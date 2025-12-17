/**
 * Padauk Zero-Knowledge Proof System - REAL ZK-SNARKs
 * 
 * Uses Semaphore Protocol for actual zero-knowledge proofs.
 * This provides cryptographic guarantees of anonymity.
 */

import { Group } from '@semaphore-protocol/group';
import { generateProof as semaphoreGenerateProof, verifyProof as semaphoreVerifyProof } from '@semaphore-protocol/proof';
import { Identity } from '@semaphore-protocol/identity';
import { PadaukIdentity } from './identity';

export interface ZKProof {
  // The Semaphore proof
  proof: {
    merkleTreeDepth: number;
    merkleTreeRoot: string;
    nullifier: string;
    message: string;
    scope: string;
    points: string[];
  };
  // Timestamp
  timestamp: number;
}

export interface GroupMembership {
  groupId: string;
  group: Group;
  memberCount: number;
}

// Store groups in memory (would be database in production)
const groups: Map<string, Group> = new Map();

/**
 * Get or create a Semaphore group
 */
export function getOrCreateGroup(groupId: string): Group {
  if (!groups.has(groupId)) {
    // Create a new group with the groupId as the identifier
    const group = new Group();
    groups.set(groupId, group);
    return group;
  }
  return groups.get(groupId)!;
}

/**
 * Add a member to a group
 */
export function addMemberToGroup(groupId: string, commitment: bigint | string): Group {
  const group = getOrCreateGroup(groupId);
  const commitmentBigInt = typeof commitment === 'string' ? BigInt(commitment) : commitment;
  
  // Check if member already exists
  if (!group.members.includes(commitmentBigInt)) {
    group.addMember(commitmentBigInt);
  }
  
  return group;
}

/**
 * Check if a member is in a group
 */
export function isMemberOfGroup(groupId: string, commitment: string): boolean {
  const group = groups.get(groupId);
  if (!group) return false;
  
  try {
    const commitmentBigInt = BigInt(commitment);
    return group.members.includes(commitmentBigInt);
  } catch {
    return false;
  }
}

/**
 * Get group info
 */
export function getGroupInfo(groupId: string): GroupMembership | null {
  const group = groups.get(groupId);
  if (!group) return null;
  
  return {
    groupId,
    group,
    memberCount: group.members.length,
  };
}

/**
 * Generate a REAL ZK proof using Semaphore
 * 
 * This generates an actual ZK-SNARK proof that:
 * 1. Proves you know a secret that corresponds to a commitment in the group
 * 2. Without revealing which commitment is yours
 * 3. Generates a unique nullifier to prevent double-actions
 */
export async function generateProof(
  identity: PadaukIdentity,
  groupId: string,
  message: string,
  scope: string
): Promise<ZKProof | null> {
  try {
    const group = groups.get(groupId);
    if (!group) {
      console.error('Group not found:', groupId);
      return null;
    }

    // Check if user is in the group
    const commitmentBigInt = BigInt(identity.commitment);
    if (!group.members.includes(commitmentBigInt)) {
      console.error('Identity not in group');
      return null;
    }

    // Generate the actual ZK-SNARK proof using Semaphore
    const proof = await semaphoreGenerateProof(
      identity.semaphoreIdentity,
      group,
      message,
      scope
    );

    return {
      proof: {
        merkleTreeDepth: proof.merkleTreeDepth,
        merkleTreeRoot: proof.merkleTreeRoot.toString(),
        nullifier: proof.nullifier.toString(),
        message: proof.message.toString(),
        scope: proof.scope.toString(),
        points: proof.points.map(p => p.toString()),
      },
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('Failed to generate proof:', error);
    return null;
  }
}

/**
 * Verify a ZK proof
 * 
 * This cryptographically verifies that:
 * 1. The prover knows a valid identity in the group
 * 2. The nullifier is correctly derived (prevents double-spending)
 * 3. The message was signed by this identity
 */
export async function verifyProof(zkProof: ZKProof, groupId: string): Promise<boolean> {
  try {
    const group = groups.get(groupId);
    if (!group) {
      console.error('Group not found for verification');
      return false;
    }

    // Reconstruct the proof object for verification
    const proofToVerify = {
      merkleTreeDepth: zkProof.proof.merkleTreeDepth,
      merkleTreeRoot: BigInt(zkProof.proof.merkleTreeRoot),
      nullifier: BigInt(zkProof.proof.nullifier),
      message: BigInt(zkProof.proof.message),
      scope: BigInt(zkProof.proof.scope),
      points: zkProof.proof.points.map(p => BigInt(p)) as [bigint, bigint, bigint, bigint, bigint, bigint, bigint, bigint],
    };

    // Verify the proof cryptographically
    const isValid = await semaphoreVerifyProof(proofToVerify);
    
    // Also verify the merkle root matches the current group
    const rootMatches = group.root.toString() === zkProof.proof.merkleTreeRoot;
    
    return isValid && rootMatches;
  } catch (error) {
    console.error('Proof verification failed:', error);
    return false;
  }
}

/**
 * Get the merkle root of a group
 */
export function getGroupRoot(groupId: string): string | null {
  const group = groups.get(groupId);
  if (!group) return null;
  return group.root.toString();
}

/**
 * Get member count
 */
export function getGroupMemberCount(groupId: string): number {
  const group = groups.get(groupId);
  return group ? group.members.length : 0;
}

// Track used nullifiers to prevent double-spending
const usedNullifiers: Set<string> = new Set();

export function isNullifierUsed(nullifier: string): boolean {
  return usedNullifiers.has(nullifier);
}

export function markNullifierUsed(nullifier: string): void {
  usedNullifiers.add(nullifier);
}
