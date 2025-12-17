'use client';

import { useState } from 'react';
import Link from 'next/link';

interface RegistrationPageProps {
  mode: 'register' | 'login';
  onSubmit: (password: string, credential?: string) => Promise<void>;
  onBack: () => void;
  isLoading: boolean;
}

export default function RegistrationPage({ mode, onSubmit, onBack, isLoading }: RegistrationPageProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [generatingStep, setGeneratingStep] = useState(0);
  const [credentialJson, setCredentialJson] = useState('');
  const [hasCredential, setHasCredential] = useState(false);

  const isRegister = mode === 'register';
  const steps = [
    'Generating Semaphore identity...',
    'Verifying credential proof...',
    'Registering with ZK proof...',
    'Encrypting local storage...',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (isRegister && hasCredential && !credentialJson.trim()) {
      setError('Please paste your credential');
      return;
    }

    // Validate credential JSON if provided
    if (isRegister && hasCredential) {
      try {
        JSON.parse(credentialJson);
      } catch {
        setError('Invalid credential format. Please paste the exact credential JSON.');
        return;
      }
    }

    // Simulate progress for registration
    if (isRegister) {
      for (let i = 0; i < steps.length; i++) {
        setGeneratingStep(i);
        await new Promise(resolve => setTimeout(resolve, 600));
      }
    }

    try {
      await onSubmit(password, hasCredential ? credentialJson : undefined);
    } catch {
      setError('Operation failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Back button */}
        <button 
          onClick={onBack}
          className="mb-8 text-gray-400 hover:text-white transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="card">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-padauk-gold to-padauk-amber flex items-center justify-center">
              {isRegister ? (
                <svg className="w-8 h-8 text-midnight-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              ) : (
                <svg className="w-8 h-8 text-midnight-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                </svg>
              )}
            </div>
            <h1 className="font-display text-2xl font-bold text-white mb-2">
              {isRegister ? 'Create Anonymous Identity' : 'Unlock Your Identity'}
            </h1>
            <p className="text-gray-400 text-sm">
              {isRegister 
                ? 'Register with zero-knowledge proof. Your identity stays private.'
                : 'Enter your password to decrypt your stored identity.'}
            </p>
          </div>

          {/* Loading state */}
          {isLoading && isRegister ? (
            <div className="py-8">
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div 
                    key={step}
                    className={`flex items-center gap-3 transition-opacity duration-300 ${
                      index <= generatingStep ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    {index < generatingStep ? (
                      <div className="w-6 h-6 rounded-full bg-jade/20 flex items-center justify-center">
                        <svg className="w-4 h-4 text-jade" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    ) : index === generatingStep ? (
                      <div className="w-6 h-6 rounded-full bg-padauk-gold/20 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-padauk-gold animate-pulse" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-midnight-600" />
                    )}
                    <span className={`text-sm ${index <= generatingStep ? 'text-gray-300' : 'text-gray-600'}`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Credential option for registration */}
              {isRegister && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setHasCredential(false)}
                      className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        !hasCredential 
                          ? 'bg-padauk-gold/20 text-padauk-gold border border-padauk-gold/50' 
                          : 'bg-midnight-700 text-gray-400 border border-midnight-600'
                      }`}
                    >
                      Quick Registration
                    </button>
                    <button
                      type="button"
                      onClick={() => setHasCredential(true)}
                      className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        hasCredential 
                          ? 'bg-jade/20 text-jade border border-jade/50' 
                          : 'bg-midnight-700 text-gray-400 border border-midnight-600'
                      }`}
                    >
                      With Credential
                    </button>
                  </div>

                  {hasCredential ? (
                    <div className="p-4 rounded-lg bg-jade/10 border border-jade/30">
                      <p className="text-jade text-sm mb-3">
                        🔐 <strong>Verified Registration</strong>
                      </p>
                      <p className="text-gray-400 text-xs mb-3">
                        Paste the credential you received from a trusted verifier.
                        The server will verify the credential WITHOUT learning your identity.
                      </p>
                      <textarea
                        value={credentialJson}
                        onChange={(e) => setCredentialJson(e.target.value)}
                        className="input-field font-mono text-xs h-24 resize-none"
                        placeholder='{"identityHash":"...","signature":"...",...}'
                      />
                      <Link 
                        href="/issuer" 
                        className="block mt-2 text-xs text-jade hover:text-jade/80"
                      >
                        Don't have a credential? Find a trusted verifier →
                      </Link>
                    </div>
                  ) : (
                    <div className="p-4 rounded-lg bg-padauk-gold/10 border border-padauk-gold/30">
                      <p className="text-padauk-gold text-sm mb-2">
                        ⚡ <strong>Quick Registration</strong>
                      </p>
                      <p className="text-gray-400 text-xs">
                        No credential needed. Your identity is still fully anonymous.
                        For higher trust networks, use credential-based registration.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Password field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {isRegister ? 'Create Password' : 'Password'}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field pr-12"
                    placeholder="Enter a strong password"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm password (register only) */}
              {isRegister && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="input-field"
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              )}

              {/* Error message */}
              {error && (
                <div className="p-3 rounded-lg bg-padauk-crimson/10 border border-padauk-crimson/30 text-padauk-crimson text-sm">
                  {error}
                </div>
              )}

              {/* Warning for registration */}
              {isRegister && (
                <div className="p-4 rounded-lg bg-midnight-700 border border-midnight-600">
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div className="text-sm">
                      <p className="text-gray-300 font-medium mb-1">Remember Your Password</p>
                      <p className="text-gray-500 text-xs">
                        If you lose this password, your identity cannot be recovered. 
                        Consider creating a backup after registration.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="loading-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </span>
                ) : isRegister ? (
                  hasCredential ? 'Register with Credential' : 'Create Anonymous Identity'
                ) : (
                  'Unlock Identity'
                )}
              </button>
            </form>
          )}

          {/* Privacy note */}
          <div className="mt-6 pt-6 border-t border-midnight-600">
            <div className="privacy-indicator justify-center">
              <span className="privacy-dot" />
              <span>
                {isRegister && hasCredential 
                  ? 'Credential verified without revealing your ID'
                  : 'All cryptography happens locally'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
