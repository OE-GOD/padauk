/**
 * Padauk Encryption System
 * 
 * End-to-end encryption for messages.
 * Messages are encrypted client-side and the server never sees plaintext.
 */

import CryptoJS from 'crypto-js';

/**
 * Generate a random encryption key
 */
export function generateKey(): string {
  const array = new Uint8Array(32);
  if (typeof window !== 'undefined' && window.crypto) {
    window.crypto.getRandomValues(array);
  } else {
    for (let i = 0; i < 32; i++) {
      array[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Derive a shared key from two parties' information
 * In production, use Diffie-Hellman key exchange
 */
export function deriveSharedKey(groupId: string, salt: string): string {
  return CryptoJS.PBKDF2(groupId, salt, {
    keySize: 256 / 32,
    iterations: 10000,
  }).toString();
}

/**
 * Encrypt a message
 */
export function encryptMessage(plaintext: string, key: string): string {
  const iv = CryptoJS.lib.WordArray.random(16);
  const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  
  // Prepend IV to ciphertext
  return iv.toString() + ':' + encrypted.toString();
}

/**
 * Decrypt a message
 */
export function decryptMessage(ciphertext: string, key: string): string | null {
  try {
    const parts = ciphertext.split(':');
    if (parts.length !== 2) return null;
    
    const iv = CryptoJS.enc.Hex.parse(parts[0]);
    const encrypted = parts[1];
    
    const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    
    return decrypted.toString(CryptoJS.enc.Utf8);
  } catch {
    return null;
  }
}

/**
 * Hash a message for signing
 */
export function hashMessage(message: string): string {
  return CryptoJS.SHA256(message).toString();
}

/**
 * Generate a random message ID
 */
export function generateMessageId(): string {
  return CryptoJS.lib.WordArray.random(16).toString();
}

