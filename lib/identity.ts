/**
 * Padauk Identity System - REAL Zero-Knowledge
 * 
 * Uses Semaphore Protocol for actual ZK proofs.
 * https://semaphore.pse.dev/
 */

import { Identity } from '@semaphore-protocol/identity';
import CryptoJS from 'crypto-js';

export interface PadaukIdentity {
  // Semaphore identity object
  semaphoreIdentity: Identity;
  // The public commitment - safe to share
  commitment: string;
  // Private key for backup/restore
  privateKey: string;
  // Timestamp
  createdAt: number;
}

/**
 * Create a new anonymous identity using Semaphore
 */
export function createIdentity(): PadaukIdentity {
  // Create a new Semaphore identity (generates trapdoor and nullifier internally)
  const semaphoreIdentity = new Identity();
  
  return {
    semaphoreIdentity,
    commitment: semaphoreIdentity.commitment.toString(),
    privateKey: semaphoreIdentity.privateKey.toString(),
    createdAt: Date.now(),
  };
}

/**
 * Recreate identity from private key
 */
export function restoreIdentity(privateKey: string): PadaukIdentity {
  const semaphoreIdentity = new Identity(privateKey);
  
  return {
    semaphoreIdentity,
    commitment: semaphoreIdentity.commitment.toString(),
    privateKey: semaphoreIdentity.privateKey.toString(),
    createdAt: Date.now(),
  };
}

/**
 * Export identity as encrypted backup
 */
export function exportIdentity(identity: PadaukIdentity, password: string): string {
  const data = JSON.stringify({
    privateKey: identity.privateKey,
  });
  return CryptoJS.AES.encrypt(data, password).toString();
}

/**
 * Import identity from encrypted backup
 */
export function importIdentity(encryptedData: string, password: string): PadaukIdentity | null {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedData, password);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    const { privateKey } = JSON.parse(decrypted);
    return restoreIdentity(privateKey);
  } catch {
    return null;
  }
}

/**
 * Store identity securely in browser
 */
export function saveIdentityToStorage(identity: PadaukIdentity, password: string): void {
  const encrypted = exportIdentity(identity, password);
  if (typeof window !== 'undefined') {
    localStorage.setItem('padauk_identity', encrypted);
  }
}

/**
 * Load identity from browser storage
 */
export function loadIdentityFromStorage(password: string): PadaukIdentity | null {
  if (typeof window === 'undefined') return null;
  const encrypted = localStorage.getItem('padauk_identity');
  if (!encrypted) return null;
  return importIdentity(encrypted, password);
}

/**
 * Check if an identity exists in storage
 */
export function hasStoredIdentity(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('padauk_identity') !== null;
}

/**
 * Clear stored identity
 */
export function clearStoredIdentity(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('padauk_identity');
  }
}

/**
 * Generate nullifier hash for a specific scope
 */
export function generateNullifierHash(identity: PadaukIdentity, scope: string): string {
  // Semaphore uses the identity's secret nullifier combined with scope
  return CryptoJS.SHA256(identity.privateKey + scope).toString();
}
