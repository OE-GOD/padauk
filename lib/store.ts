/**
 * Padauk Store - Data Management
 * 
 * Handles storage of commitments and encrypted messages.
 * Uses the real Semaphore group system.
 */

import { 
  getOrCreateGroup, 
  addMemberToGroup, 
  isMemberOfGroup, 
  getGroupInfo,
  getGroupMemberCount as zkGetMemberCount,
  isNullifierUsed as zkIsNullifierUsed,
  markNullifierUsed as zkMarkNullifierUsed
} from './zkproof';

interface EncryptedMessage {
  id: string;
  groupId: string;
  encryptedContent: string;
  nullifier: string;
  merkleRoot: string;
  timestamp: number;
  proofValid: boolean;
}

// In-memory message store
const messages: Map<string, EncryptedMessage[]> = new Map();
const commitments: Set<string> = new Set();

/**
 * Initialize the default public group
 */
export function initializeStore(): void {
  getOrCreateGroup('public');
  if (!messages.has('public')) {
    messages.set('public', []);
  }
}

/**
 * Register a new identity commitment
 */
export function registerCommitment(commitment: string, groupId: string = 'public'): boolean {
  // Check if commitment already exists globally
  if (commitments.has(commitment)) {
    // Already registered, but we return true for privacy (don't reveal if exists)
    return true;
  }
  
  try {
    // Add to global commitments
    commitments.add(commitment);
    
    // Add to Semaphore group
    addMemberToGroup(groupId, commitment);
    
    // Initialize messages array for group if needed
    if (!messages.has(groupId)) {
      messages.set(groupId, []);
    }
    
    return true;
  } catch (error) {
    console.error('Failed to register commitment:', error);
    return false;
  }
}

/**
 * Get a group by ID
 */
export function getGroup(groupId: string) {
  return getGroupInfo(groupId);
}

/**
 * Create a new group
 */
export function createGroup(groupId: string) {
  getOrCreateGroup(groupId);
  if (!messages.has(groupId)) {
    messages.set(groupId, []);
  }
  return getGroupInfo(groupId);
}

/**
 * Add a message to a group
 */
export function addMessage(
  groupId: string,
  message: EncryptedMessage
): boolean {
  // Check if nullifier was already used
  if (zkIsNullifierUsed(message.nullifier)) {
    console.error('Nullifier already used');
    return false;
  }
  
  // Mark nullifier as used
  zkMarkNullifierUsed(message.nullifier);
  
  // Get or create message list for group
  let groupMessages = messages.get(groupId);
  if (!groupMessages) {
    groupMessages = [];
    messages.set(groupId, groupMessages);
  }
  
  // Add message
  groupMessages.push(message);
  
  return true;
}

/**
 * Get messages for a group
 */
export function getMessages(groupId: string, limit: number = 100): EncryptedMessage[] {
  const groupMessages = messages.get(groupId) || [];
  return groupMessages.slice(-limit);
}

/**
 * Check if a nullifier has been used
 */
export function isNullifierUsed(nullifier: string): boolean {
  return zkIsNullifierUsed(nullifier);
}

/**
 * Get group member count
 */
export function getGroupMemberCount(groupId: string): number {
  return zkGetMemberCount(groupId);
}

/**
 * Check if a commitment is registered
 */
export function isCommitmentRegistered(commitment: string): boolean {
  return commitments.has(commitment);
}

/**
 * Check if commitment is member of specific group
 */
export function isCommitmentInGroup(commitment: string, groupId: string): boolean {
  return isMemberOfGroup(groupId, commitment);
}

/**
 * Get all groups
 */
export function getAllGroups() {
  const groupIds = Array.from(messages.keys());
  return groupIds.map(id => ({
    groupId: id,
    memberCount: zkGetMemberCount(id),
  }));
}

// Initialize on import
initializeStore();
