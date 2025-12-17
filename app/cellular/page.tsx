'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CellularProtectionPage() {
  const [activeTab, setActiveTab] = useState<'sim' | 'mesh' | 'combo'>('sim');

  return (
    <div className="min-h-screen bg-mesh">
      {/* Header */}
      <header className="border-b border-midnight-700 bg-midnight-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-padauk-gold to-padauk-amber flex items-center justify-center">
              <svg className="w-5 h-5 text-midnight-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">Cellular Protection</h1>
              <p className="text-xs text-gray-500">ZK Solutions for Mobile Networks</p>
            </div>
          </Link>
          
          <Link href="/" className="btn-secondary text-sm py-2 px-4">
            ← Back
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Intro */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Protecting You on Cellular Networks
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Cell towers track your location. Here's how ZK technology can help - 
            even when you must use cellular data.
          </p>
        </div>

        {/* The Problem */}
        <div className="card bg-padauk-crimson/10 border-padauk-crimson/30 mb-8">
          <h3 className="font-bold text-padauk-crimson mb-4 flex items-center gap-2">
            <span className="text-xl">⚠️</span>
            The Problem: Cell Towers See Everything
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="font-mono text-sm bg-midnight-900 p-4 rounded-lg">
              <p className="text-gray-500 mb-2"># What cell tower records:</p>
              <p className="text-padauk-crimson">IMEI: 352099001761481</p>
              <p className="text-padauk-crimson">IMSI: 310260123456789</p>
              <p className="text-padauk-crimson">Location: 16.8661° N, 96.1951° E</p>
              <p className="text-padauk-crimson">Time: 2024-01-15 14:32:07</p>
              <p className="text-padauk-crimson">SIM Owner: Aung Kyaw (NRC: 12/...)</p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="mb-3">Every time your phone connects to a cell tower:</p>
              <ul className="space-y-2">
                <li>📱 <strong>IMEI</strong> - Your phone's unique hardware ID</li>
                <li>📶 <strong>IMSI</strong> - Your SIM card's unique ID</li>
                <li>📍 <strong>Location</strong> - Tower triangulation (100m accuracy)</li>
                <li>👤 <strong>Identity</strong> - SIM registration data</li>
              </ul>
              <p className="mt-3 text-padauk-crimson">
                This data is logged and can be requested by authorities.
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('sim')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'sim'
                ? 'bg-padauk-gold text-midnight-900'
                : 'bg-midnight-700 text-gray-400 hover:bg-midnight-600'
            }`}
          >
            🔄 Anonymous SIM
          </button>
          <button
            onClick={() => setActiveTab('mesh')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'mesh'
                ? 'bg-padauk-gold text-midnight-900'
                : 'bg-midnight-700 text-gray-400 hover:bg-midnight-600'
            }`}
          >
            🕸️ Mesh Network
          </button>
          <button
            onClick={() => setActiveTab('combo')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'combo'
                ? 'bg-padauk-gold text-midnight-900'
                : 'bg-midnight-700 text-gray-400 hover:bg-midnight-600'
            }`}
          >
            ⚡ Combined
          </button>
        </div>

        {/* Anonymous SIM Solution */}
        {activeTab === 'sim' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card">
              <h3 className="font-bold text-white text-xl mb-4">
                Solution 1: Anonymous SIM + ZK Credentials
              </h3>
              
              <div className="space-y-6">
                {/* How it works */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-padauk-gold">How It Works</h4>
                    <div className="space-y-3">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-padauk-gold font-bold text-sm">1</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                          <strong className="text-white">Community Pool</strong>: Trusted organizer 
                          buys SIM cards in bulk. SIMs are NOT registered to individuals.
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-padauk-gold font-bold text-sm">2</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                          <strong className="text-white">ZK Assignment</strong>: You get a SIM with 
                          a ZK credential proving "valid community member" - NOT your identity.
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-padauk-gold font-bold text-sm">3</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                          <strong className="text-white">Regular Rotation</strong>: SIMs are swapped 
                          regularly. Your usage patterns can't be tracked long-term.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-midnight-700 rounded-lg p-4">
                    <h4 className="font-semibold text-jade mb-3">What Operator Sees</h4>
                    <div className="font-mono text-xs space-y-2">
                      <p className="text-gray-500"># Cell tower record:</p>
                      <p className="text-gray-400">IMSI: 310260<span className="text-jade">XXXXXX</span> (pool SIM)</p>
                      <p className="text-gray-400">SIM Owner: <span className="text-jade">"Community Pool #42"</span></p>
                      <p className="text-gray-400">Individual: <span className="text-jade">UNKNOWN</span></p>
                      <p className="text-gray-400">ZK Proof: <span className="text-jade">VALID</span></p>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">
                      They know SOMEONE from the community is using this SIM.
                      They DON'T know WHO.
                    </p>
                  </div>
                </div>

                {/* Requirements */}
                <div className="p-4 rounded-lg bg-padauk-gold/10 border border-padauk-gold/30">
                  <h4 className="font-semibold text-padauk-gold mb-2">⚠️ Requirements</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Need trusted community organizer to manage SIM pool</li>
                    <li>• SIMs must be purchased anonymously (cash, no ID)</li>
                    <li>• Physical distribution must be secure</li>
                    <li>• Regular rotation increases security</li>
                    <li>• Works best with eSIMs (easier to rotate)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mesh Network Solution */}
        {activeTab === 'mesh' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card">
              <h3 className="font-bold text-white text-xl mb-4">
                Solution 2: Mesh Network (No Cell Towers)
              </h3>
              
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-padauk-gold">How It Works</h4>
                    <div className="space-y-3">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-padauk-gold font-bold text-sm">1</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                          <strong className="text-white">Direct Connection</strong>: Phones communicate 
                          via Bluetooth/WiFi Direct - NO cell towers involved.
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-padauk-gold font-bold text-sm">2</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                          <strong className="text-white">Relay Hopping</strong>: Messages hop through 
                          multiple phones. Like Tor, but local.
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-padauk-gold font-bold text-sm">3</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                          <strong className="text-white">ZK Verification</strong>: Each hop verifies 
                          the message has valid ZK proof - no identity revealed.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-midnight-700 rounded-lg p-4">
                    <h4 className="font-semibold text-jade mb-3">Message Path</h4>
                    <div className="font-mono text-xs">
                      <p className="text-padauk-gold">You</p>
                      <p className="text-gray-500">  ↓ (Bluetooth, 10m)</p>
                      <p className="text-gray-400">Phone A [ZK: ✓]</p>
                      <p className="text-gray-500">  ↓ (WiFi Direct, 50m)</p>
                      <p className="text-gray-400">Phone B [ZK: ✓]</p>
                      <p className="text-gray-500">  ↓ (Bluetooth, 10m)</p>
                      <p className="text-gray-400">Phone C [ZK: ✓]</p>
                      <p className="text-gray-500">  ↓ (WiFi Direct, 50m)</p>
                      <p className="text-jade">Recipient</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">
                      Each relay only knows previous and next hop.
                      No one knows the full path.
                    </p>
                  </div>
                </div>

                {/* Best for */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-jade/10 border border-jade/30">
                    <h4 className="font-semibold text-jade mb-2">✓ Perfect For</h4>
                    <ul className="text-sm text-gray-400 space-y-1">
                      <li>• Protests (many people nearby)</li>
                      <li>• Internet shutdowns</li>
                      <li>• Rural areas (extend range)</li>
                      <li>• Maximum anonymity</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-padauk-crimson/10 border border-padauk-crimson/30">
                    <h4 className="font-semibold text-padauk-crimson mb-2">⚠️ Limitations</h4>
                    <ul className="text-sm text-gray-400 space-y-1">
                      <li>• Need other Padauk users nearby</li>
                      <li>• Shorter range than cellular</li>
                      <li>• Messages may be delayed</li>
                      <li>• Battery usage higher</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Combined Solution */}
        {activeTab === 'combo' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card">
              <h3 className="font-bold text-white text-xl mb-4">
                ⚡ Maximum Protection: Combined Approach
              </h3>
              
              <div className="space-y-6">
                <p className="text-gray-400">
                  For maximum security against sophisticated adversaries, combine multiple techniques:
                </p>

                <div className="bg-midnight-700 rounded-lg p-6">
                  <h4 className="font-semibold text-white mb-4">The Ultimate Setup</h4>
                  
                  <div className="space-y-4">
                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-lg bg-padauk-gold/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">📱</span>
                      </div>
                      <div>
                        <h5 className="font-semibold text-padauk-gold">Burner Phone + Anonymous SIM</h5>
                        <p className="text-sm text-gray-400">
                          Use a phone bought with cash. Use anonymous SIM from community pool.
                          Phone IMEI + SIM IMSI cannot be linked to you.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-lg bg-padauk-amber/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">🔐</span>
                      </div>
                      <div>
                        <h5 className="font-semibold text-padauk-amber">ZK Credentials</h5>
                        <p className="text-sm text-gray-400">
                          Your identity is verified once (in person) and converted to ZK credential.
                          All future authentications reveal NOTHING about who you are.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-lg bg-jade/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">🕸️</span>
                      </div>
                      <div>
                        <h5 className="font-semibold text-jade">Mesh First, Cellular Backup</h5>
                        <p className="text-sm text-gray-400">
                          Use mesh network when possible (protests, meetings). Fall back to 
                          cellular with anonymous SIM only when needed.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-lg bg-sapphire/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">🔄</span>
                      </div>
                      <div>
                        <h5 className="font-semibold text-sapphire">Regular Rotation</h5>
                        <p className="text-sm text-gray-400">
                          Rotate SIMs weekly. Change phones monthly. Never create patterns.
                          Use different locations for different activities.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* What adversary sees */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-padauk-crimson/10 border border-padauk-crimson/30">
                    <h4 className="font-semibold text-padauk-crimson mb-3">👁️ What Adversary CAN See</h4>
                    <ul className="text-sm text-gray-400 space-y-2">
                      <li>• "A community pool SIM is active at tower X"</li>
                      <li>• "Encrypted data is being transmitted"</li>
                      <li>• "Someone with valid ZK proof sent a message"</li>
                      <li>• "X number of community members exist"</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-jade/10 border border-jade/30">
                    <h4 className="font-semibold text-jade mb-3">🔒 What Adversary CANNOT See</h4>
                    <ul className="text-sm text-gray-400 space-y-2">
                      <li>• WHO is using this SIM</li>
                      <li>• WHAT the messages say</li>
                      <li>• WHO is talking to whom</li>
                      <li>• Your real identity or location patterns</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Action items */}
            <div className="card bg-padauk-gold/10 border-padauk-gold/30">
              <h3 className="font-bold text-padauk-gold mb-4">📋 How to Set This Up</h3>
              <ol className="space-y-3 text-sm text-gray-300">
                <li className="flex gap-3">
                  <span className="text-padauk-gold font-bold">1.</span>
                  <span>Find/create a trusted community SIM pool organizer</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-padauk-gold font-bold">2.</span>
                  <span>Get verified in person, receive ZK credential</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-padauk-gold font-bold">3.</span>
                  <span>Receive anonymous SIM from pool</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-padauk-gold font-bold">4.</span>
                  <span>Install Padauk and register with credential</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-padauk-gold font-bold">5.</span>
                  <span>Enable mesh mode for local communication</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-padauk-gold font-bold">6.</span>
                  <span>Rotate SIM regularly (weekly recommended)</span>
                </li>
              </ol>
            </div>
          </div>
        )}

        {/* Burmese Summary */}
        <div className="mt-8 card bg-midnight-700">
          <h3 className="font-bold text-padauk-gold mb-4">🇲🇲 အကျဉ်းချုပ်</h3>
          <div className="text-sm text-gray-300 space-y-3">
            <p>
              <strong>Cellular သုံးရင်တောင် ကာကွယ်နိုင်ပါတယ်:</strong>
            </p>
            <ol className="space-y-2 text-gray-400">
              <li><strong className="text-padauk-gold">1. Anonymous SIM</strong> - Community pool ကနေ SIM ယူပါ။ သင့်နာမည်နဲ့ မချိတ်ဆက်ပါ။</li>
              <li><strong className="text-padauk-gold">2. ZK Credential</strong> - "ဒီလူက verify လုပ်ပြီးသားပါ" ဆိုတာပဲ သက်သေပြပါ။ ဘယ်သူလဲ မပြောပါ။</li>
              <li><strong className="text-padauk-gold">3. Mesh Network</strong> - Cell tower မသုံးပဲ အနီးအနားက ဖုန်းတွေကနေ relay လုပ်ပါ။</li>
              <li><strong className="text-padauk-gold">4. Rotation</strong> - SIM ကို မကြာခဏ လဲပါ။ Pattern မဖန်တီးပါနဲ့။</li>
            </ol>
            <p className="text-jade mt-4">
              <strong>ရလဒ်:</strong> Operator က "Community member တစ်ယောက် active ဖြစ်နေတယ်" ဆိုတာပဲ သိမယ်။ 
              <strong> ဘယ်သူလဲ</strong> ဆိုတာ <strong>မသိနိုင်ဘူး</strong>။
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

