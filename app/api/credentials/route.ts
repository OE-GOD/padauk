/**
 * Credentials API
 * 
 * Handles credential verification for registration.
 * The server verifies proofs WITHOUT learning identity.
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  verifyCredentialProof, 
  markCredentialUsed, 
  getAllIssuers,
  getIssuer,
  CredentialProof
} from '@/lib/credentials';
import { registerCommitment, getGroupMemberCount } from '@/lib/store';
import { getGroupRoot } from '@/lib/zkproof';

/**
 * POST: Register with a credential proof
 * 
 * The server receives:
 * - A proof that the user has a valid credential
 * - The user's identity commitment
 * 
 * The server DOES NOT receive:
 * - The user's real name
 * - The user's ID number
 * - Any identifying information
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { credentialProof, groupId = 'public' } = body;

    if (!credentialProof) {
      return NextResponse.json(
        { error: 'Credential proof required' },
        { status: 400 }
      );
    }

    const proof = credentialProof as CredentialProof;

    // Verify the credential proof
    const verification = verifyCredentialProof(proof);
    
    if (!verification.valid) {
      return NextResponse.json(
        { error: verification.reason || 'Invalid credential proof' },
        { status: 403 }
      );
    }

    // Mark credential as used (prevents double-registration)
    markCredentialUsed(proof.nullifier);

    // Register the identity commitment to the group
    const success = registerCommitment(proof.identityCommitment, groupId);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to register' },
        { status: 500 }
      );
    }

    const merkleRoot = getGroupRoot(groupId);
    const issuer = getIssuer(proof.issuerId);

    return NextResponse.json({
      success: true,
      message: 'Registered with verified credential',
      memberCount: getGroupMemberCount(groupId),
      merkleRoot,
      verifiedBy: issuer?.name || 'Unknown Issuer',
      // Note: We return NO identifying information
      // The server only knows: "someone with a valid credential joined"
    });
  } catch (error) {
    console.error('Credential registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * GET: List trusted issuers
 */
export async function GET() {
  const issuers = getAllIssuers();
  
  return NextResponse.json({
    success: true,
    issuers: issuers.map(i => ({
      id: i.id,
      name: i.name,
      // Don't expose private key obviously
    })),
    message: 'Trusted credential issuers',
  });
}

