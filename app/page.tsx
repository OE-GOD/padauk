'use client';

import { useState, useEffect } from 'react';
import { 
  createIdentity, 
  PadaukIdentity, 
  saveIdentityToStorage, 
  loadIdentityFromStorage, 
  hasStoredIdentity,
  exportIdentity,
  clearStoredIdentity
} from '@/lib/identity';
import { generateCredentialProof, Credential } from '@/lib/credentials';
import LandingPage from '@/app/components/LandingPage';
import RegistrationPage from '@/app/components/RegistrationPage';
import MessagingPage from '@/app/components/MessagingPage';

type AppState = 'landing' | 'register' | 'login' | 'messaging';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [identity, setIdentity] = useState<PadaukIdentity | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasExistingIdentity, setHasExistingIdentity] = useState(false);

  useEffect(() => {
    const hasIdentity = hasStoredIdentity();
    setHasExistingIdentity(hasIdentity);
    setIsLoading(false);
  }, []);

  const handleCreateIdentity = async (password: string, credentialJson?: string) => {
    setIsLoading(true);
    try {
      // Create new Semaphore identity
      const newIdentity = createIdentity();
      
      console.log('Created identity with commitment:', newIdentity.commitment);

      // If credential provided, use credential-based registration
      if (credentialJson) {
        const credential: Credential = JSON.parse(credentialJson);
        
        // Generate ZK proof of credential
        const credentialProof = generateCredentialProof(credential, newIdentity.commitment);
        
        console.log('Generated credential proof');
        
        // Register with credential proof
        const response = await fetch('/api/credentials', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ credentialProof }),
        });
        
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || 'Failed to verify credential');
        }
        
        console.log('Registered with credential. Verified by:', data.verifiedBy);
      } else {
        // Standard registration (no credential)
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ commitment: newIdentity.commitment }),
        });
        
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || 'Failed to register identity');
        }
        
        console.log('Registered to group. Merkle root:', data.merkleRoot);
      }
      
      // Save to local storage (encrypted with password)
      saveIdentityToStorage(newIdentity, password);
      
      setIdentity(newIdentity);
      setHasExistingIdentity(true);
      setAppState('messaging');
    } catch (error) {
      console.error('Registration error:', error);
      alert(error instanceof Error ? error.message : 'Failed to create identity. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (password: string) => {
    setIsLoading(true);
    try {
      const loadedIdentity = loadIdentityFromStorage(password);
      if (!loadedIdentity) {
        throw new Error('Invalid password or corrupted data');
      }
      
      // Re-register to ensure we're in the group (idempotent)
      await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commitment: loadedIdentity.commitment }),
      });
      
      setIdentity(loadedIdentity);
      setAppState('messaging');
    } catch (error) {
      console.error('Login error:', error);
      alert('Failed to unlock identity. Please check your password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setIdentity(null);
    setAppState('landing');
  };

  const handleExportBackup = (password: string): string | null => {
    if (!identity) return null;
    return exportIdentity(identity, password);
  };

  const handleDeleteIdentity = () => {
    clearStoredIdentity();
    setIdentity(null);
    setHasExistingIdentity(false);
    setAppState('landing');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-padauk-gold to-padauk-amber animate-pulse" />
          <p className="text-gray-400">Initializing Semaphore protocol...</p>
        </div>
      </div>
    );
  }

  switch (appState) {
    case 'landing':
      return (
        <LandingPage 
          hasExistingIdentity={hasExistingIdentity}
          onCreateNew={() => setAppState('register')}
          onLogin={() => setAppState('login')}
        />
      );
    
    case 'register':
      return (
        <RegistrationPage 
          mode="register"
          onSubmit={handleCreateIdentity}
          onBack={() => setAppState('landing')}
          isLoading={isLoading}
        />
      );
    
    case 'login':
      return (
        <RegistrationPage 
          mode="login"
          onSubmit={handleLogin}
          onBack={() => setAppState('landing')}
          isLoading={isLoading}
        />
      );
    
    case 'messaging':
      return (
        <MessagingPage 
          identity={identity!}
          onLogout={handleLogout}
          onExportBackup={handleExportBackup}
          onDeleteIdentity={handleDeleteIdentity}
        />
      );
    
    default:
      return null;
  }
}
