'use client';

import Link from 'next/link';
import SecurityGuide from '@/app/components/SecurityGuide';

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-mesh">
      {/* Header */}
      <header className="border-b border-midnight-700 bg-midnight-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-padauk-gold to-padauk-amber flex items-center justify-center">
              <svg className="w-5 h-5 text-midnight-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">Security Guide</h1>
              <p className="text-xs text-gray-500">Protect Yourself from Tracking</p>
            </div>
          </Link>
          
          <Link href="/" className="btn-secondary text-sm py-2 px-4">
            ← Back to App
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Complete Security Guide
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Padauk protects your identity and messages, but you need to take additional 
            steps to protect your physical location. Read this guide carefully.
          </p>
        </div>

        <SecurityGuide />

        {/* Additional Resources */}
        <div className="mt-8 card">
          <h3 className="font-bold text-white mb-4">📚 Additional Resources</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <a 
              href="https://ssd.eff.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-midnight-700 hover:bg-midnight-600 transition-colors"
            >
              <p className="font-semibold text-padauk-gold">EFF Surveillance Self-Defense</p>
              <p className="text-gray-500">Comprehensive security guides</p>
            </a>
            <a 
              href="https://www.torproject.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-midnight-700 hover:bg-midnight-600 transition-colors"
            >
              <p className="font-semibold text-padauk-gold">Tor Project</p>
              <p className="text-gray-500">Anonymous browsing</p>
            </a>
            <a 
              href="https://signal.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-midnight-700 hover:bg-midnight-600 transition-colors"
            >
              <p className="font-semibold text-padauk-gold">Signal</p>
              <p className="text-gray-500">Encrypted messaging (requires phone #)</p>
            </a>
            <a 
              href="https://briarproject.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-lg bg-midnight-700 hover:bg-midnight-600 transition-colors"
            >
              <p className="font-semibold text-padauk-gold">Briar</p>
              <p className="text-gray-500">Works without internet (Bluetooth mesh)</p>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

