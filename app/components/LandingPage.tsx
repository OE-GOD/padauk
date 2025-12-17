'use client';

import { useState } from 'react';
import Link from 'next/link';

interface LandingPageProps {
  hasExistingIdentity: boolean;
  onCreateNew: () => void;
  onLogin: () => void;
}

export default function LandingPage({ hasExistingIdentity, onCreateNew, onLogin }: LandingPageProps) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl mx-auto text-center stagger-children">
          {/* Logo/Icon */}
          <div className="mb-8">
            <div className="relative inline-block">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-padauk-gold via-padauk-amber to-padauk-crimson animate-float">
                <div className="w-full h-full rounded-full bg-midnight-900/30 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>
              <div className="absolute -inset-4 rounded-full bg-padauk-gold/20 blur-2xl animate-pulse-slow" />
            </div>
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-padauk-gold via-padauk-amber to-white bg-clip-text text-transparent">
              Padauk
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-2 font-light">
            Anonymous Secure Messaging
          </p>
          
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Protected by Real ZK-SNARKs • ID Verified Without Exposure • No Traces Left
          </p>

          {/* Security Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <span className="secure-badge">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              End-to-End Encrypted
            </span>
            <span className="secure-badge">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
              </svg>
              Real ZK Proofs
            </span>
            <span className="secure-badge">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              ID Verified Anonymously
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            {hasExistingIdentity ? (
              <>
                <button onClick={onLogin} className="btn-primary text-lg px-8 py-4">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                    </svg>
                    Unlock Identity
                  </span>
                </button>
                <button onClick={onCreateNew} className="btn-secondary text-lg px-8 py-4">
                  Create New Identity
                </button>
              </>
            ) : (
              <button onClick={onCreateNew} className="btn-primary text-lg px-8 py-4">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Create Anonymous Identity
                </span>
              </button>
            )}
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Link 
              href="/privacy"
              className="inline-flex items-center gap-2 text-jade hover:text-jade/80 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Privacy Dashboard
            </Link>
            <Link 
              href="/cellular"
              className="inline-flex items-center gap-2 text-padauk-gold hover:text-padauk-amber transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
              </svg>
              Cellular Protection
            </Link>
            <Link 
              href="/security"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Security Guide
            </Link>
            <Link 
              href="/issuer"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Issuer Portal
            </Link>
          </div>

          {/* How it works toggle */}
          <button 
            onClick={() => setShowInfo(!showInfo)}
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 mx-auto"
          >
            <span>{showInfo ? 'Hide' : 'Show'} how it protects you</span>
            <svg 
              className={`w-4 h-4 transition-transform ${showInfo ? 'rotate-180' : ''}`} 
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </main>

      {/* How it works section */}
      {showInfo && (
        <section className="px-4 pb-16 animate-slide-down">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center mb-12 text-white">
              How We Protect You From Phone Operators
            </h2>
            
            {/* The Problem */}
            <div className="card bg-padauk-crimson/10 border-padauk-crimson/30 mb-8">
              <h3 className="text-lg font-bold text-padauk-crimson mb-4">⚠️ The Problem: Phone Operators Know Everything</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-300 mb-2">What phone operators store:</p>
                  <ul className="text-gray-400 space-y-1">
                    <li>• Your name and ID (SIM registration)</li>
                    <li>• Who you call and message</li>
                    <li>• Your location (cell towers)</li>
                    <li>• Message contents (SMS)</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-300 mb-2">What regimes can do:</p>
                  <ul className="text-gray-400 space-y-1">
                    <li>• Force operators to hand over data</li>
                    <li>• Identify and arrest dissidents</li>
                    <li>• Track movements and contacts</li>
                    <li>• Build social network maps</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="card-glow">
                <div className="w-12 h-12 rounded-full bg-padauk-gold/20 flex items-center justify-center mb-4">
                  <span className="text-padauk-gold font-bold text-xl">1</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Verify ID Offline</h3>
                <p className="text-gray-400 text-sm">
                  A trusted person (community leader, NGO) verifies your real ID <strong className="text-padauk-gold">in person</strong>. 
                  They create a cryptographic credential - the actual ID data is <strong className="text-jade">never stored online</strong>.
                </p>
              </div>

              <div className="card-glow">
                <div className="w-12 h-12 rounded-full bg-padauk-amber/20 flex items-center justify-center mb-4">
                  <span className="text-padauk-amber font-bold text-xl">2</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Prove Without Revealing</h3>
                <p className="text-gray-400 text-sm">
                  When you register, you prove you have a valid credential using <strong className="text-padauk-gold">zero-knowledge proofs</strong>.
                  The server learns: "Someone verified joined" - NOT who you are.
                </p>
              </div>

              <div className="card-glow">
                <div className="w-12 h-12 rounded-full bg-jade/20 flex items-center justify-center mb-4">
                  <span className="text-jade font-bold text-xl">3</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Communicate Anonymously</h3>
                <p className="text-gray-400 text-sm">
                  Messages are encrypted end-to-end. Each message includes a ZK proof of membership.
                  <strong className="text-jade"> No one can trace messages back to you</strong> - not even us.
                </p>
              </div>
            </div>

            {/* Comparison table */}
            <div className="card bg-midnight-900/50 overflow-hidden">
              <h3 className="text-lg font-semibold text-white mb-6">🔐 Padauk vs Phone Operators</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-midnight-600">
                      <th className="text-left py-3 px-4 text-gray-400">Data</th>
                      <th className="text-center py-3 px-4 text-padauk-crimson">Phone Operator</th>
                      <th className="text-center py-3 px-4 text-jade">Padauk</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    <tr className="border-b border-midnight-700">
                      <td className="py-3 px-4">Real Name</td>
                      <td className="text-center py-3 px-4 text-padauk-crimson">✓ Stored</td>
                      <td className="text-center py-3 px-4 text-jade">✗ Never Collected</td>
                    </tr>
                    <tr className="border-b border-midnight-700">
                      <td className="py-3 px-4">ID Number</td>
                      <td className="text-center py-3 px-4 text-padauk-crimson">✓ Stored</td>
                      <td className="text-center py-3 px-4 text-jade">✗ Only Hash (irreversible)</td>
                    </tr>
                    <tr className="border-b border-midnight-700">
                      <td className="py-3 px-4">Message Content</td>
                      <td className="text-center py-3 px-4 text-padauk-crimson">✓ Can Read</td>
                      <td className="text-center py-3 px-4 text-jade">✗ Encrypted</td>
                    </tr>
                    <tr className="border-b border-midnight-700">
                      <td className="py-3 px-4">Who Talks to Whom</td>
                      <td className="text-center py-3 px-4 text-padauk-crimson">✓ Full Graph</td>
                      <td className="text-center py-3 px-4 text-jade">✗ Anonymous Groups</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Location</td>
                      <td className="text-center py-3 px-4 text-padauk-crimson">✓ Cell Towers</td>
                      <td className="text-center py-3 px-4 text-jade">✗ Internet Only</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="px-4 py-6 border-t border-midnight-700">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            Padauk - Named after Myanmar's resilient national flower 🌺
          </p>
          <div className="privacy-indicator">
            <span className="privacy-dot" />
            <span>Using Semaphore Protocol - Real ZK-SNARKs</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
