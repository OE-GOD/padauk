/**
 * Credential Issuance API
 * 
 * This is for TRUSTED ISSUERS to create credentials.
 * In production, this would be a separate, secure system.
 * 
 * IMPORTANT: The issuer verifies identity OFFLINE (in person).
 * They only send the HASH of the identity data, never the actual data.
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  createIdentityHash, 
  issueCredential, 
  createIssuer,
  getAllIssuers,
  Issuer
} from '@/lib/credentials';

// Store issuer sessions (in production, use proper auth)
const issuerSessions: Map<string, Issuer> = new Map();

/**
 * POST: Issue a credential
 * 
 * The issuer sends:
 * - Identity hash (NOT the actual name/ID)
 * - Their issuer credentials
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, issuerKey, identityHash, issuerName } = body;

    // Create new issuer
    if (action === 'create_issuer') {
      if (!issuerName) {
        return NextResponse.json(
          { error: 'Issuer name required' },
          { status: 400 }
        );
      }

      const issuer = createIssuer(issuerName);
      
      // Store session
      issuerSessions.set(issuer.id, issuer);

      return NextResponse.json({
        success: true,
        issuer: {
          id: issuer.id,
          name: issuer.name,
          publicKey: issuer.publicKey,
          // In production, private key would be given securely
          privateKey: issuer.privateKey,
        },
        message: 'Issuer created. Save your private key securely!',
      });
    }

    // Issue credential
    if (action === 'issue_credential') {
      if (!issuerKey || !identityHash) {
        return NextResponse.json(
          { error: 'Issuer key and identity hash required' },
          { status: 400 }
        );
      }

      // Find issuer by private key
      let issuer: Issuer | null = null;
      for (const [, i] of issuerSessions) {
        if (i.privateKey === issuerKey) {
          issuer = i;
          break;
        }
      }

      if (!issuer) {
        return NextResponse.json(
          { error: 'Invalid issuer key' },
          { status: 403 }
        );
      }

      // Issue the credential
      const credential = issueCredential(issuer, identityHash);

      return NextResponse.json({
        success: true,
        credential,
        message: 'Credential issued. Give this to the user securely.',
        // IMPORTANT: The server has NO record of who this credential belongs to
        // Only the hash exists - it cannot be reversed
      });
    }

    // Hash identity data (helper for issuers)
    if (action === 'hash_identity') {
      const { name, idNumber, extra } = body;
      
      if (!name || !idNumber) {
        return NextResponse.json(
          { error: 'Name and ID number required' },
          { status: 400 }
        );
      }

      const hash = createIdentityHash(name, idNumber, extra);

      return NextResponse.json({
        success: true,
        identityHash: hash,
        message: 'Identity hashed. The original data is NOT stored.',
        warning: 'This hash cannot be reversed to reveal the identity.',
      });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Issuance error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  const issuers = getAllIssuers();
  
  return NextResponse.json({
    success: true,
    issuers,
    instructions: {
      step1: 'Create an issuer account (trusted authority only)',
      step2: 'Verify user identity IN PERSON with their ID document',
      step3: 'Hash their identity data (name + ID number)',
      step4: 'Issue credential with the hash',
      step5: 'Give credential to user (QR code, file, etc.)',
      note: 'The actual identity data is NEVER stored online',
    },
  });
}

