'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface PrivacyConfig {
  anonymousSIM: boolean;
  trafficObfuscation: boolean;
  onionRouting: boolean;
  routingNodes: number;
  decoyTraffic: boolean;
  messageDelays: boolean;
  meshNetwork: boolean;
  voiceEncryption: boolean;
}

export default function PrivacyDashboard() {
  const [config, setConfig] = useState<PrivacyConfig>({
    anonymousSIM: false,
    trafficObfuscation: true,
    onionRouting: true,
    routingNodes: 3,
    decoyTraffic: true,
    messageDelays: true,
    meshNetwork: false,
    voiceEncryption: true,
  });

  const [privacyScore, setPrivacyScore] = useState(0);

  // Calculate privacy score
  useEffect(() => {
    let score = 0;
    if (config.anonymousSIM) score += 20;
    if (config.trafficObfuscation) score += 15;
    if (config.onionRouting) score += 15;
    score += Math.min(config.routingNodes * 5, 15);
    if (config.decoyTraffic) score += 10;
    if (config.messageDelays) score += 10;
    if (config.meshNetwork) score += 10;
    if (config.voiceEncryption) score += 5;
    setPrivacyScore(score);
  }, [config]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-jade';
    if (score >= 50) return 'text-padauk-gold';
    return 'text-padauk-crimson';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Maximum Protection';
    if (score >= 70) return 'Strong Protection';
    if (score >= 50) return 'Moderate Protection';
    if (score >= 30) return 'Basic Protection';
    return 'Vulnerable';
  };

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
              <h1 className="font-display text-xl font-bold text-white">Privacy Dashboard</h1>
              <p className="text-xs text-gray-500">Ultimate Protection Settings</p>
            </div>
          </Link>
          
          <Link href="/" className="btn-secondary text-sm py-2 px-4">
            ← Back
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Privacy Score */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Your Privacy Score</h2>
              <p className="text-gray-400 text-sm">Configure settings below to improve protection</p>
            </div>
            <div className="text-center">
              <div className={`text-5xl font-bold ${getScoreColor(privacyScore)}`}>
                {privacyScore}
              </div>
              <div className={`text-sm ${getScoreColor(privacyScore)}`}>
                {getScoreLabel(privacyScore)}
              </div>
            </div>
          </div>

          {/* Score Bar */}
          <div className="h-4 bg-midnight-700 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${
                privacyScore >= 80 ? 'bg-jade' :
                privacyScore >= 50 ? 'bg-padauk-gold' : 'bg-padauk-crimson'
              }`}
              style={{ width: `${privacyScore}%` }}
            />
          </div>
        </div>

        {/* What Padauk Protects */}
        <div className="card mb-8 bg-jade/10 border-jade/30">
          <h3 className="font-bold text-jade mb-4">✓ What Padauk Protects (Always On)</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <span className="text-jade text-lg">✓</span>
              <div>
                <p className="text-white font-medium">Message Content</p>
                <p className="text-gray-400 text-sm">AES-256 end-to-end encryption</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-jade text-lg">✓</span>
              <div>
                <p className="text-white font-medium">Your Identity</p>
                <p className="text-gray-400 text-sm">ZK proofs reveal nothing about you</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-jade text-lg">✓</span>
              <div>
                <p className="text-white font-medium">Who You Talk To</p>
                <p className="text-gray-400 text-sm">Anonymous group communication</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-jade text-lg">✓</span>
              <div>
                <p className="text-white font-medium">Voice Calls</p>
                <p className="text-gray-400 text-sm">WebRTC with E2E encryption</p>
              </div>
            </div>
          </div>
        </div>

        {/* Configuration Sections */}
        <div className="space-y-6">
          {/* Anonymous SIM */}
          <div className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">📱</span>
                  <h3 className="font-bold text-white">Anonymous SIM</h3>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-padauk-gold/20 text-padauk-gold">+20 points</span>
                </div>
                <p className="text-gray-400 text-sm mb-3">
                  Use a community pool SIM that's not registered to your identity. 
                  Combined with ZK credentials, the operator cannot know who you are.
                </p>
                {!config.anonymousSIM && (
                  <Link href="/cellular" className="text-padauk-gold text-sm hover:underline">
                    Learn how to get an anonymous SIM →
                  </Link>
                )}
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.anonymousSIM}
                  onChange={(e) => setConfig({ ...config, anonymousSIM: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-midnight-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-jade"></div>
              </label>
            </div>
          </div>

          {/* Traffic Obfuscation */}
          <div className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🎭</span>
                  <h3 className="font-bold text-white">Traffic Obfuscation</h3>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-padauk-gold/20 text-padauk-gold">+15 points</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Makes Padauk traffic look like normal web browsing. 
                  Operators cannot tell you're using a privacy app.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.trafficObfuscation}
                  onChange={(e) => setConfig({ ...config, trafficObfuscation: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-midnight-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-jade"></div>
              </label>
            </div>
          </div>

          {/* Onion Routing */}
          <div className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🧅</span>
                  <h3 className="font-bold text-white">Onion Routing</h3>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-padauk-gold/20 text-padauk-gold">+15 points</span>
                </div>
                <p className="text-gray-400 text-sm mb-3">
                  Routes messages through multiple nodes (like Tor). 
                  Each node only knows the previous and next hop.
                </p>
                {config.onionRouting && (
                  <div className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm">Routing nodes:</span>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={config.routingNodes}
                      onChange={(e) => setConfig({ ...config, routingNodes: parseInt(e.target.value) })}
                      className="flex-1 h-2 bg-midnight-600 rounded-lg appearance-none cursor-pointer accent-padauk-gold"
                    />
                    <span className="text-padauk-gold font-bold">{config.routingNodes}</span>
                  </div>
                )}
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.onionRouting}
                  onChange={(e) => setConfig({ ...config, onionRouting: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-midnight-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-jade"></div>
              </label>
            </div>
          </div>

          {/* Decoy Traffic */}
          <div className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">📊</span>
                  <h3 className="font-bold text-white">Decoy Traffic</h3>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-padauk-gold/20 text-padauk-gold">+10 points</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Generates fake traffic to mask your real communication patterns. 
                  Uses more battery but prevents traffic analysis.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.decoyTraffic}
                  onChange={(e) => setConfig({ ...config, decoyTraffic: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-midnight-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-jade"></div>
              </label>
            </div>
          </div>

          {/* Message Delays */}
          <div className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">⏱️</span>
                  <h3 className="font-bold text-white">Message Delays</h3>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-padauk-gold/20 text-padauk-gold">+10 points</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Adds random delays to message sending to prevent timing correlation attacks. 
                  Messages may take 1-60 seconds longer.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.messageDelays}
                  onChange={(e) => setConfig({ ...config, messageDelays: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-midnight-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-jade"></div>
              </label>
            </div>
          </div>

          {/* Mesh Network */}
          <div className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🕸️</span>
                  <h3 className="font-bold text-white">Mesh Network</h3>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-padauk-gold/20 text-padauk-gold">+10 points</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Enables device-to-device communication via Bluetooth/WiFi. 
                  Works without cellular and completely bypasses towers.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.meshNetwork}
                  onChange={(e) => setConfig({ ...config, meshNetwork: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-midnight-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-jade"></div>
              </label>
            </div>
          </div>
        </div>

        {/* What Adversary Sees */}
        <div className="mt-8 card">
          <h3 className="font-bold text-white mb-4">👁️ What the Operator/Adversary Sees</h3>
          <div className="bg-midnight-700 rounded-lg p-4 font-mono text-sm">
            <p className="text-gray-500 mb-3"># Network Traffic Analysis:</p>
            <p className="text-gray-400">
              Source: <span className={config.anonymousSIM ? 'text-jade' : 'text-padauk-crimson'}>
                {config.anonymousSIM ? '"Community Pool SIM #XX"' : '"Registered SIM - [YOUR NAME]"'}
              </span>
            </p>
            <p className="text-gray-400">
              Traffic Type: <span className={config.trafficObfuscation ? 'text-jade' : 'text-padauk-crimson'}>
                {config.trafficObfuscation ? '"Normal HTTPS (cdn.example.com)"' : '"Padauk App Traffic"'}
              </span>
            </p>
            <p className="text-gray-400">
              Destination: <span className={config.onionRouting ? 'text-jade' : 'text-padauk-crimson'}>
                {config.onionRouting ? `"Unknown (${config.routingNodes} hops)"` : '"Padauk Server"'}
              </span>
            </p>
            <p className="text-gray-400">
              Pattern: <span className={config.decoyTraffic ? 'text-jade' : 'text-padauk-crimson'}>
                {config.decoyTraffic ? '"Constant noise, no pattern"' : '"Burst when messaging"'}
              </span>
            </p>
            <p className="text-gray-400">
              Timing: <span className={config.messageDelays ? 'text-jade' : 'text-padauk-crimson'}>
                {config.messageDelays ? '"Random delays"' : '"Real-time correlation possible"'}
              </span>
            </p>
            <p className="text-gray-400">
              Content: <span className="text-jade">"[ENCRYPTED - Cannot Read]"</span>
            </p>
            <p className="text-gray-400">
              Identity: <span className="text-jade">"[UNKNOWN - ZK Proof Only]"</span>
            </p>
          </div>
        </div>

        {/* Burmese Summary */}
        <div className="mt-8 card bg-padauk-gold/10 border-padauk-gold/30">
          <h3 className="font-bold text-padauk-gold mb-4">🇲🇲 အကျဉ်းချုပ်</h3>
          <div className="text-sm text-gray-300 space-y-2">
            <p><strong>Privacy Score {privacyScore}%</strong> - {getScoreLabel(privacyScore)}</p>
            <p>
              {privacyScore >= 80 
                ? 'သင့်ရဲ့ communication တွေ အကောင်းဆုံး ကာကွယ်ထားပါပြီ။'
                : privacyScore >= 50
                ? 'ကာကွယ်မှု ကောင်းပါတယ်၊ ဒါပေမယ့် ပိုကောင်းအောင် လုပ်နိုင်ပါသေးတယ်။'
                : 'ကာကွယ်မှု အားနည်းပါတယ်။ အပေါ်က settings တွေ ဖွင့်ပါ။'}
            </p>
            <p className="text-jade">
              <strong>အမြဲတမ်း ကာကွယ်ပေးတာ:</strong> Message content, Identity, Voice calls
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

