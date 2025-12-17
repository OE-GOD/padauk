'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Issuer {
  id: string;
  name: string;
  publicKey: string;
  privateKey: string;
}

interface Credential {
  identityHash: string;
  signature: string;
  issuerId: string;
  issuedAt: number;
  blindingFactor: string;
}

export default function IssuerPage() {
  const [step, setStep] = useState<'intro' | 'create' | 'issue'>('intro');
  const [issuer, setIssuer] = useState<Issuer | null>(null);
  const [issuerName, setIssuerName] = useState('');
  const [issuerKey, setIssuerKey] = useState('');
  
  // For identity hashing
  const [realName, setRealName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [identityHash, setIdentityHash] = useState('');
  
  // Issued credential
  const [credential, setCredential] = useState<Credential | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const createIssuer = async () => {
    if (!issuerName.trim()) {
      alert('Please enter issuer name');
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await fetch('/api/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_issuer',
          issuerName: issuerName.trim(),
        }),
      });
      
      const data = await response.json();
      if (data.success) {
        setIssuer(data.issuer);
        setStep('issue');
      } else {
        alert(data.error || 'Failed to create issuer');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to create issuer');
    } finally {
      setIsLoading(false);
    }
  };

  const hashIdentity = async () => {
    if (!realName.trim() || !idNumber.trim()) {
      alert('Please enter name and ID number');
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await fetch('/api/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'hash_identity',
          name: realName.trim(),
          idNumber: idNumber.trim(),
        }),
      });
      
      const data = await response.json();
      if (data.success) {
        setIdentityHash(data.identityHash);
        // Clear the original data - we don't need it anymore
        setRealName('');
        setIdNumber('');
      } else {
        alert(data.error || 'Failed to hash identity');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to hash identity');
    } finally {
      setIsLoading(false);
    }
  };

  const issueCredential = async () => {
    if (!identityHash) {
      alert('Please hash identity first');
      return;
    }
    
    const key = issuer?.privateKey || issuerKey;
    if (!key) {
      alert('Please enter issuer private key');
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await fetch('/api/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'issue_credential',
          issuerKey: key,
          identityHash,
        }),
      });
      
      const data = await response.json();
      if (data.success) {
        setCredential(data.credential);
      } else {
        alert(data.error || 'Failed to issue credential');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to issue credential');
    } finally {
      setIsLoading(false);
    }
  };

  const copyCredential = () => {
    if (credential) {
      navigator.clipboard.writeText(JSON.stringify(credential));
      alert('Credential copied! Give this to the user securely.');
    }
  };

  return (
    <div className="min-h-screen bg-mesh">
      {/* Header */}
      <header className="border-b border-midnight-700 bg-midnight-900/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-padauk-gold to-padauk-amber flex items-center justify-center">
              <svg className="w-5 h-5 text-midnight-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">Credential Issuer</h1>
              <p className="text-xs text-gray-500">Trusted Authority Portal</p>
            </div>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {step === 'intro' && (
          <div className="space-y-8 animate-fade-in">
            {/* Warning */}
            <div className="card bg-padauk-crimson/10 border-padauk-crimson/30">
              <div className="flex gap-4">
                <div className="text-padauk-crimson text-2xl">⚠️</div>
                <div>
                  <h2 className="text-lg font-bold text-padauk-crimson mb-2">For Trusted Authorities Only</h2>
                  <p className="text-gray-400 text-sm">
                    This portal is for community leaders, NGOs, or other trusted parties who verify 
                    people's identities IN PERSON. Misuse of this system endangers lives.
                  </p>
                </div>
              </div>
            </div>

            {/* How it works */}
            <div className="card">
              <h2 className="text-xl font-bold text-white mb-6">How Credential Issuance Works</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-padauk-gold font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Verify Identity In Person</h3>
                    <p className="text-gray-400 text-sm">
                      Meet the person face-to-face. Check their ID document (NRC, passport, etc.)
                      Do NOT do this online - physical verification is essential.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-padauk-gold font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Hash Their Identity</h3>
                    <p className="text-gray-400 text-sm">
                      Enter their name and ID number here. The system creates a one-way hash.
                      <strong className="text-padauk-gold"> The original data is NOT stored.</strong>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-padauk-gold font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Issue Credential</h3>
                    <p className="text-gray-400 text-sm">
                      Sign the hash with your issuer key. This creates a credential that proves 
                      "a trusted party verified this person" without revealing who they are.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-padauk-gold font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Give Credential to User</h3>
                    <p className="text-gray-400 text-sm">
                      Transfer the credential securely (USB, QR code, encrypted file).
                      The user can now register anonymously using this credential.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy guarantee */}
            <div className="card bg-jade/10 border-jade/30">
              <h3 className="text-lg font-bold text-jade mb-3">🔐 Privacy Guarantee</h3>
              <p className="text-gray-300 text-sm">
                <strong>What the phone operator / server sees:</strong> "Someone with a valid credential registered"
                <br /><br />
                <strong>What the operator CANNOT know:</strong>
              </p>
              <ul className="text-gray-400 text-sm mt-2 space-y-1">
                <li>• The person's real name</li>
                <li>• Their ID number</li>
                <li>• Which issuer verified them (optional to hide)</li>
                <li>• Any connection between credential and messages</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={() => setStep('create')}
                className="btn-primary flex-1"
              >
                Create New Issuer Account
              </button>
              <button
                onClick={() => setStep('issue')}
                className="btn-secondary flex-1"
              >
                I Have an Issuer Key
              </button>
            </div>
          </div>
        )}

        {step === 'create' && (
          <div className="card max-w-md mx-auto animate-fade-in">
            <h2 className="text-xl font-bold text-white mb-6">Create Issuer Account</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Issuer Name / Organization
                </label>
                <input
                  type="text"
                  value={issuerName}
                  onChange={(e) => setIssuerName(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Community Verification Center"
                />
              </div>

              <button
                onClick={createIssuer}
                disabled={isLoading}
                className="btn-primary w-full"
              >
                {isLoading ? 'Creating...' : 'Create Issuer'}
              </button>

              <button
                onClick={() => setStep('intro')}
                className="btn-secondary w-full"
              >
                Back
              </button>
            </div>
          </div>
        )}

        {step === 'issue' && (
          <div className="space-y-6 animate-fade-in">
            {/* Issuer info */}
            {issuer && (
              <div className="card bg-jade/10 border-jade/30">
                <h3 className="text-lg font-bold text-jade mb-3">✓ Issuer Created</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">Name:</span> <span className="text-white">{issuer.name}</span></p>
                  <p><span className="text-gray-500">ID:</span> <span className="text-white font-mono">{issuer.id}</span></p>
                  <div>
                    <span className="text-gray-500">Private Key (SAVE THIS):</span>
                    <div className="mt-1 p-2 bg-midnight-900 rounded font-mono text-xs text-padauk-gold break-all">
                      {issuer.privateKey}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Enter existing key */}
            {!issuer && (
              <div className="card">
                <h3 className="text-lg font-bold text-white mb-4">Enter Issuer Key</h3>
                <input
                  type="password"
                  value={issuerKey}
                  onChange={(e) => setIssuerKey(e.target.value)}
                  className="input-field"
                  placeholder="Your issuer private key"
                />
              </div>
            )}

            {/* Hash identity */}
            <div className="card">
              <h3 className="text-lg font-bold text-white mb-4">Step 1: Hash Identity</h3>
              <p className="text-gray-400 text-sm mb-4">
                Enter the person's verified identity. This data will be hashed and then 
                <strong className="text-padauk-gold"> immediately discarded</strong>.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name (as on ID)
                  </label>
                  <input
                    type="text"
                    value={realName}
                    onChange={(e) => setRealName(e.target.value)}
                    className="input-field"
                    placeholder="Enter verified name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    ID Number (NRC / Passport)
                  </label>
                  <input
                    type="text"
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    className="input-field"
                    placeholder="Enter ID number"
                  />
                </div>

                <button
                  onClick={hashIdentity}
                  disabled={isLoading || !realName || !idNumber}
                  className="btn-secondary w-full"
                >
                  {isLoading ? 'Hashing...' : 'Hash Identity (Data Not Stored)'}
                </button>
              </div>

              {identityHash && (
                <div className="mt-4 p-3 bg-midnight-700 rounded">
                  <p className="text-xs text-gray-500 mb-1">Identity Hash (safe to store):</p>
                  <p className="font-mono text-xs text-jade break-all">{identityHash}</p>
                </div>
              )}
            </div>

            {/* Issue credential */}
            {identityHash && (
              <div className="card">
                <h3 className="text-lg font-bold text-white mb-4">Step 2: Issue Credential</h3>
                
                <button
                  onClick={issueCredential}
                  disabled={isLoading}
                  className="btn-primary w-full"
                >
                  {isLoading ? 'Issuing...' : 'Issue Credential'}
                </button>
              </div>
            )}

            {/* Credential result */}
            {credential && (
              <div className="card bg-jade/10 border-jade/30">
                <h3 className="text-lg font-bold text-jade mb-4">✓ Credential Issued</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Give this credential to the user. They can use it to register anonymously.
                </p>
                
                <div className="p-3 bg-midnight-900 rounded font-mono text-xs text-gray-300 break-all max-h-40 overflow-y-auto">
                  {JSON.stringify(credential, null, 2)}
                </div>

                <button
                  onClick={copyCredential}
                  className="btn-primary w-full mt-4"
                >
                  Copy Credential
                </button>
              </div>
            )}

            <button
              onClick={() => {
                setStep('intro');
                setCredential(null);
                setIdentityHash('');
              }}
              className="btn-secondary w-full"
            >
              Start Over
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

