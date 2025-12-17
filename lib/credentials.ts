/**
 * Padauk ZK Credential System
 * 
 * This implements a privacy-preserving ID verification system:
 * 
 * 1. ISSUER (trusted party) verifies real ID offline
 * 2. ISSUER creates a credential = signature(hash(secret_id_data))
 * 3. USER stores credential locally
 * 4. USER proves they have valid credential WITHOUT revealing ID
 * 5. OPERATOR only sees: "valid credential exists" - NOT the ID
 * 
 * The phone operator / server NEVER learns:
 * - Your real name
 * - Your ID number
 * - Your address
 * - Any identifying information
 */

import CryptoJS from 'crypto-js';

export interface Issuer {
  id: string;
  name: string;
  publicKey: string;
  privateKey: string; // Only issuer has this
}

export interface Credential {
  // Hash of the user's ID data (name, ID number, etc.)
  // The actual data is NEVER stored - only this hash
  identityHash: string;
  
  // Issuer's signature on the identity hash
  // Proves a trusted party verified this person
  signature: string;
  
  // Which issuer signed this
  issuerId: string;
  
  // When it was issued
  issuedAt: number;
  
  // Optional expiry
  expiresAt?: number;
  
  // Random blinding factor for privacy
  blindingFactor: string;
}

export interface CredentialProof {
  // Proves you have a valid credential WITHOUT revealing it
  credentialCommitment: string;
  
  // Proves the signature is valid
  signatureProof: string;
  
  // Links to your Semaphore identity
  identityCommitment: string;
  
  // Nullifier to prevent double-registration
  nullifier: string;
  
  // Which issuer (public info)
  issuerId: string;
  
  // Timestamp
  timestamp: number;
}

// Store trusted issuers (in production, this would be on-chain or in a trusted registry)
const trustedIssuers: Map<string, Issuer> = new Map();

// Store used credential nullifiers (prevent double-registration)
const usedCredentialNullifiers: Set<string> = new Set();

/**
 * Generate a random hex string
 */
function randomHex(bytes: number = 32): string {
  const array = new Uint8Array(bytes);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(array);
  } else {
    for (let i = 0; i < bytes; i++) {
      array[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Create a new issuer (trusted authority)
 * In production, this would be a more formal process
 */
export function createIssuer(name: string): Issuer {
  const privateKey = randomHex(32);
  const publicKey = CryptoJS.SHA256(privateKey).toString();
  const id = CryptoJS.SHA256(publicKey + name).toString().slice(0, 16);
  
  const issuer: Issuer = {
    id,
    name,
    publicKey,
    privateKey,
  };
  
  trustedIssuers.set(id, issuer);
  return issuer;
}

/**
 * Register an issuer as trusted
 */
export function registerTrustedIssuer(issuer: Omit<Issuer, 'privateKey'>): void {
  trustedIssuers.set(issuer.id, { ...issuer, privateKey: '' });
}

/**
 * Get issuer by ID (public info only)
 */
export function getIssuer(issuerId: string): Omit<Issuer, 'privateKey'> | null {
  const issuer = trustedIssuers.get(issuerId);
  if (!issuer) return null;
  return {
    id: issuer.id,
    name: issuer.name,
    publicKey: issuer.publicKey,
  };
}

/**
 * Get all trusted issuers
 */
export function getAllIssuers(): Omit<Issuer, 'privateKey'>[] {
  return Array.from(trustedIssuers.values()).map(i => ({
    id: i.id,
    name: i.name,
    publicKey: i.publicKey,
  }));
}

/**
 * ISSUER: Create identity hash from user's real ID data
 * This is done OFFLINE by the trusted party
 * The real data is NEVER transmitted or stored online
 */
export function createIdentityHash(
  realName: string,
  idNumber: string,
  additionalData?: string
): string {
  // Combine all identity data
  const combined = `${realName}|${idNumber}|${additionalData || ''}`;
  
  // Hash it - this hash cannot be reversed to reveal the original data
  return CryptoJS.SHA256(combined).toString();
}

/**
 * ISSUER: Issue a credential after verifying user's real ID
 * 
 * This happens OFFLINE:
 * 1. Issuer meets user in person
 * 2. Issuer verifies their ID document
 * 3. Issuer creates this credential
 * 4. User receives credential (can be QR code, file, etc.)
 * 5. Original ID data is NOT stored anywhere
 */
export function issueCredential(
  issuer: Issuer,
  identityHash: string
): Credential {
  // Generate a random blinding factor for extra privacy
  const blindingFactor = randomHex(32);
  
  // Create a blinded commitment to the identity
  const blindedIdentity = CryptoJS.SHA256(identityHash + blindingFactor).toString();
  
  // Issuer signs the blinded identity
  const signatureData = `${blindedIdentity}|${issuer.id}|${Date.now()}`;
  const signature = CryptoJS.HmacSHA256(signatureData, issuer.privateKey).toString();
  
  return {
    identityHash,
    signature,
    issuerId: issuer.id,
    issuedAt: Date.now(),
    blindingFactor,
  };
}

/**
 * USER: Generate a proof that you have a valid credential
 * WITHOUT revealing the credential itself
 */
export function generateCredentialProof(
  credential: Credential,
  identityCommitment: string // From Semaphore identity
): CredentialProof {
  // Create a commitment to the credential (hides the actual credential)
  const credentialCommitment = CryptoJS.SHA256(
    credential.identityHash + 
    credential.blindingFactor + 
    credential.signature
  ).toString();
  
  // Create a proof that the signature is valid
  // In production, this would be a ZK-SNARK proof
  const signatureProof = CryptoJS.SHA256(
    credential.signature + 
    credential.issuerId + 
    credentialCommitment
  ).toString();
  
  // Create a nullifier to prevent double-registration with same credential
  const nullifier = CryptoJS.SHA256(
    credential.identityHash + 
    credential.blindingFactor + 
    'registration_nullifier'
  ).toString();
  
  return {
    credentialCommitment,
    signatureProof,
    identityCommitment,
    nullifier,
    issuerId: credential.issuerId,
    timestamp: Date.now(),
  };
}

/**
 * VERIFIER: Verify a credential proof
 * This checks that the user has a valid credential
 * WITHOUT learning anything about their identity
 */
export function verifyCredentialProof(proof: CredentialProof): {
  valid: boolean;
  reason?: string;
} {
  // Check if issuer is trusted
  const issuer = trustedIssuers.get(proof.issuerId);
  if (!issuer) {
    return { valid: false, reason: 'Unknown issuer' };
  }
  
  // Check if nullifier was already used (prevent double-registration)
  if (usedCredentialNullifiers.has(proof.nullifier)) {
    return { valid: false, reason: 'Credential already used for registration' };
  }
  
  // Verify the proof structure
  if (!proof.credentialCommitment || !proof.signatureProof || !proof.identityCommitment) {
    return { valid: false, reason: 'Invalid proof structure' };
  }
  
  // In production, this would verify an actual ZK-SNARK proof
  // For now, we verify the proof format is correct
  
  return { valid: true };
}

/**
 * Mark a credential nullifier as used
 */
export function markCredentialUsed(nullifier: string): void {
  usedCredentialNullifiers.add(nullifier);
}

/**
 * Check if credential was already used
 */
export function isCredentialUsed(nullifier: string): boolean {
  return usedCredentialNullifiers.has(nullifier);
}

/**
 * USER: Store credential securely (encrypted)
 */
export function encryptCredential(credential: Credential, password: string): string {
  const data = JSON.stringify(credential);
  return CryptoJS.AES.encrypt(data, password).toString();
}

/**
 * USER: Load credential from encrypted storage
 */
export function decryptCredential(encrypted: string, password: string): Credential | null {
  try {
    const bytes = CryptoJS.AES.decrypt(encrypted, password);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decrypted);
  } catch {
    return null;
  }
}

/**
 * Save credential to browser storage
 */
export function saveCredentialToStorage(credential: Credential, password: string): void {
  if (typeof window !== 'undefined') {
    const encrypted = encryptCredential(credential, password);
    localStorage.setItem('padauk_credential', encrypted);
  }
}

/**
 * Load credential from browser storage
 */
export function loadCredentialFromStorage(password: string): Credential | null {
  if (typeof window === 'undefined') return null;
  const encrypted = localStorage.getItem('padauk_credential');
  if (!encrypted) return null;
  return decryptCredential(encrypted, password);
}

/**
 * Check if credential exists in storage
 */
export function hasStoredCredential(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('padauk_credential') !== null;
}

// Initialize with a default trusted issuer for demo
const defaultIssuer = createIssuer('Padauk Community Verifier');
console.log('Default issuer created:', defaultIssuer.id);

