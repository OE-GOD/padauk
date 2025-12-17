/**
 * Registration API - Real Semaphore Groups
 * 
 * Registers identity commitments to Semaphore groups.
 */

import { NextRequest, NextResponse } from 'next/server';
import { registerCommitment, isCommitmentRegistered, getGroupMemberCount } from '@/lib/store';
import { getGroupRoot } from '@/lib/zkproof';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { commitment, groupId = 'public' } = body;

    // Validate commitment format (should be a bigint string)
    if (!commitment || typeof commitment !== 'string') {
      return NextResponse.json(
        { error: 'Invalid commitment format' },
        { status: 400 }
      );
    }

    // Try to parse as BigInt to validate
    try {
      BigInt(commitment);
    } catch {
      return NextResponse.json(
        { error: 'Commitment must be a valid BigInt string' },
        { status: 400 }
      );
    }

    // Register the commitment to the Semaphore group
    const success = registerCommitment(commitment, groupId);

    if (!success) {
      return NextResponse.json(
        { error: 'Registration failed' },
        { status: 500 }
      );
    }

    const merkleRoot = getGroupRoot(groupId);

    return NextResponse.json({
      success: true,
      message: 'Identity registered to Semaphore group',
      memberCount: getGroupMemberCount(groupId),
      merkleRoot,
      groupId,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  const memberCount = getGroupMemberCount('public');
  const merkleRoot = getGroupRoot('public');
  
  return NextResponse.json({
    memberCount,
    merkleRoot,
    message: 'Padauk Anonymous Network - Real ZK Proofs',
  });
}
