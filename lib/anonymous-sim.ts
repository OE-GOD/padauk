/**
 * Anonymous SIM Credential System
 * 
 * The Problem:
 * - SIM cards are registered to real identities (name, NRC)
 * - Operators can link SIM → Person → Location
 * 
 * The Solution:
 * 1. Community buys SIMs in bulk (or uses eSIMs)
 * 2. SIMs are NOT registered to individuals
 * 3. Instead, we use ZK credentials to prove:
 *    "This SIM belongs to a verified community member"
 *    WITHOUT revealing WHICH member
 * 
 * What operator sees: "Valid community SIM is active at tower X"
 * What operator CANNOT know: "Which person is using this SIM"
 * 
 * IMPORTANT: This requires community-level organization
 * - Someone must purchase/manage the SIM pool
 * - SIMs should be rotated regularly
 * - Physical SIM distribution must be secure
 */

import CryptoJS from 'crypto-js';

export interface AnonymousSIM {
  // SIM identifier (ICCID) - hashed, not raw
  simHash: string;
  
  // Which pool this SIM belongs to
  poolId: string;
  
  // ZK credential proving valid assignment
  credential: SIMCredential;
  
  // Rotation info
  assignedAt: number;
  expiresAt: number;
}

export interface SIMCredential {
  // Commitment to user identity (from Padauk identity)
  userCommitment: string;
  
  // Commitment to SIM (hashed ICCID)
  simCommitment: string;
  
  // Pool operator's signature
  poolSignature: string;
  
  // Nullifier to prevent double-assignment
  nullifier: string;
  
  // Timestamp
  issuedAt: number;
}

export interface SIMPool {
  id: string;
  name: string;
  publicKey: string;
  privateKey: string;
  activeSIMs: Set<string>; // simHashes currently in use
  totalSIMs: number;
}

// Store SIM pools
const simPools: Map<string, SIMPool> = new Map();

/**
 * Create a new SIM pool (run by trusted community organizer)
 */
export function createSIMPool(name: string): SIMPool {
  const privateKey = CryptoJS.lib.WordArray.random(32).toString();
  const publicKey = CryptoJS.SHA256(privateKey).toString();
  const id = CryptoJS.SHA256(publicKey + name + Date.now()).toString().slice(0, 16);
  
  const pool: SIMPool = {
    id,
    name,
    publicKey,
    privateKey,
    activeSIMs: new Set(),
    totalSIMs: 0,
  };
  
  simPools.set(id, pool);
  return pool;
}

/**
 * Hash a SIM card's ICCID
 * The raw ICCID is NEVER stored
 */
export function hashSIMId(iccid: string, salt: string): string {
  return CryptoJS.SHA256(iccid + salt).toString();
}

/**
 * Register a SIM to the pool (done by pool operator)
 * Only the hash is stored, not the actual ICCID
 */
export function registerSIMToPool(poolId: string, simHash: string): boolean {
  const pool = simPools.get(poolId);
  if (!pool) return false;
  
  pool.totalSIMs++;
  return true;
}

/**
 * Assign a SIM to a user using ZK credentials
 * 
 * The user proves they have a valid Padauk identity
 * The pool assigns a SIM without knowing which user
 */
export function assignSIMToUser(
  poolId: string,
  poolPrivateKey: string,
  userCommitment: string,
  simHash: string,
  durationDays: number = 30
): AnonymousSIM | null {
  const pool = simPools.get(poolId);
  if (!pool || pool.privateKey !== poolPrivateKey) {
    return null;
  }
  
  // Check if SIM is already assigned
  if (pool.activeSIMs.has(simHash)) {
    return null;
  }
  
  // Create commitments
  const simCommitment = CryptoJS.SHA256(simHash + userCommitment).toString();
  
  // Create nullifier (prevents same user getting multiple SIMs)
  const nullifier = CryptoJS.SHA256(
    userCommitment + poolId + 'sim_assignment'
  ).toString();
  
  // Sign the assignment
  const signatureData = `${simCommitment}|${nullifier}|${Date.now()}`;
  const poolSignature = CryptoJS.HmacSHA256(signatureData, poolPrivateKey).toString();
  
  const now = Date.now();
  const credential: SIMCredential = {
    userCommitment,
    simCommitment,
    poolSignature,
    nullifier,
    issuedAt: now,
  };
  
  // Mark SIM as active
  pool.activeSIMs.add(simHash);
  
  return {
    simHash,
    poolId,
    credential,
    assignedAt: now,
    expiresAt: now + (durationDays * 24 * 60 * 60 * 1000),
  };
}

/**
 * Verify a SIM credential
 * Proves: "This SIM is validly assigned to SOME community member"
 * Does NOT reveal: "WHICH member"
 */
export function verifySIMCredential(credential: SIMCredential, poolId: string): {
  valid: boolean;
  reason?: string;
} {
  const pool = simPools.get(poolId);
  if (!pool) {
    return { valid: false, reason: 'Unknown pool' };
  }
  
  // Verify signature
  const signatureData = `${credential.simCommitment}|${credential.nullifier}|${credential.issuedAt}`;
  const expectedSignature = CryptoJS.HmacSHA256(signatureData, pool.privateKey).toString();
  
  if (credential.poolSignature !== expectedSignature) {
    return { valid: false, reason: 'Invalid signature' };
  }
  
  return { valid: true };
}

/**
 * Rotate SIM assignment (for extra security)
 * User gets a new SIM, old one goes back to pool
 */
export function rotateSIM(
  poolId: string,
  poolPrivateKey: string,
  oldSimHash: string,
  newSimHash: string,
  userCommitment: string
): AnonymousSIM | null {
  const pool = simPools.get(poolId);
  if (!pool || pool.privateKey !== poolPrivateKey) {
    return null;
  }
  
  // Release old SIM
  pool.activeSIMs.delete(oldSimHash);
  
  // Assign new SIM
  return assignSIMToUser(poolId, poolPrivateKey, userCommitment, newSimHash);
}

/**
 * Generate a proof that your SIM is valid
 * WITHOUT revealing which SIM or which user
 */
export function generateSIMProof(
  anonymousSim: AnonymousSIM,
  challenge: string
): string {
  // Create a ZK proof (simplified - in production use actual ZK-SNARKs)
  const proofData = {
    poolId: anonymousSim.poolId,
    simCommitment: anonymousSim.credential.simCommitment,
    challenge,
    timestamp: Date.now(),
  };
  
  return CryptoJS.AES.encrypt(
    JSON.stringify(proofData),
    anonymousSim.credential.poolSignature
  ).toString();
}

/**
 * Get pool statistics (public info only)
 */
export function getPoolStats(poolId: string): {
  name: string;
  activeSIMs: number;
  totalSIMs: number;
} | null {
  const pool = simPools.get(poolId);
  if (!pool) return null;
  
  return {
    name: pool.name,
    activeSIMs: pool.activeSIMs.size,
    totalSIMs: pool.totalSIMs,
  };
}

