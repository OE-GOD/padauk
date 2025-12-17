'use client';

import { useState } from 'react';

export default function SecurityGuide() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <div className="space-y-4">
      {/* Critical Warning */}
      <div className="card bg-padauk-crimson/20 border-padauk-crimson/50">
        <div className="flex gap-3">
          <div className="text-2xl">🚨</div>
          <div>
            <h3 className="font-bold text-padauk-crimson mb-2">Critical Security Warning</h3>
            <p className="text-gray-300 text-sm">
              Padauk protects your <strong>identity and messages</strong>, but your 
              <strong className="text-padauk-crimson"> physical location can still be tracked</strong> if 
              you're connected to cellular networks. Read below for protection.
            </p>
          </div>
        </div>
      </div>

      {/* Location Tracking */}
      <div className="card">
        <button 
          onClick={() => toggle('location')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">📍</span>
            <span className="font-semibold text-white">Location Tracking Protection</span>
          </div>
          <svg className={`w-5 h-5 text-gray-400 transition-transform ${expanded === 'location' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {expanded === 'location' && (
          <div className="mt-4 pt-4 border-t border-midnight-600 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-padauk-crimson/10 border border-padauk-crimson/30">
                <h4 className="font-semibold text-padauk-crimson mb-2">❌ DON'T Do This</h4>
                <ul className="text-sm text-gray-400 space-y-2">
                  <li>• Use cellular data (4G/5G) from your regular location</li>
                  <li>• Keep GPS/location services on</li>
                  <li>• Use home/work WiFi without VPN</li>
                  <li>• Make traditional phone calls about sensitive topics</li>
                  <li>• Use the same SIM card you used before</li>
                </ul>
              </div>
              
              <div className="p-4 rounded-lg bg-jade/10 border border-jade/30">
                <h4 className="font-semibold text-jade mb-2">✓ DO This Instead</h4>
                <ul className="text-sm text-gray-400 space-y-2">
                  <li>• Use public WiFi (café, library) + VPN</li>
                  <li>• Turn off GPS and location services</li>
                  <li>• Use airplane mode + WiFi only</li>
                  <li>• Use Padauk voice calls instead of phone calls</li>
                  <li>• Vary your locations - don't create patterns</li>
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-midnight-700">
              <h4 className="font-semibold text-padauk-gold mb-2">🔒 Best Practice Setup</h4>
              <ol className="text-sm text-gray-400 space-y-2">
                <li>1. <strong>Turn ON</strong> Airplane Mode</li>
                <li>2. <strong>Turn ON</strong> WiFi (while in airplane mode)</li>
                <li>3. Connect to <strong>public WiFi</strong> (not home/work)</li>
                <li>4. Use <strong>VPN</strong> (ProtonVPN, Mullvad recommended)</li>
                <li>5. Use Padauk for all communication</li>
              </ol>
              <p className="text-xs text-gray-500 mt-3">
                This way: No cell tower tracking, WiFi location is public place (not your home), 
                VPN hides your IP address.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Phone Calls */}
      <div className="card">
        <button 
          onClick={() => toggle('calls')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">📞</span>
            <span className="font-semibold text-white">Safe Voice Calls</span>
          </div>
          <svg className={`w-5 h-5 text-gray-400 transition-transform ${expanded === 'calls' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {expanded === 'calls' && (
          <div className="mt-4 pt-4 border-t border-midnight-600 space-y-4">
            <div className="p-4 rounded-lg bg-padauk-crimson/10 border border-padauk-crimson/30">
              <h4 className="font-semibold text-padauk-crimson mb-2">⚠️ Traditional Phone Calls Are NOT Safe</h4>
              <p className="text-sm text-gray-400">
                When you make a regular phone call, the operator knows:
              </p>
              <ul className="text-sm text-gray-400 mt-2 space-y-1">
                <li>• Your identity (SIM registration)</li>
                <li>• Who you're calling</li>
                <li>• Your location (cell tower)</li>
                <li>• Call duration</li>
                <li>• They can record the call</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-jade/10 border border-jade/30">
              <h4 className="font-semibold text-jade mb-2">✓ Use Encrypted Voice Calls</h4>
              <p className="text-sm text-gray-400 mb-3">
                Padauk voice calls are peer-to-peer and encrypted. The operator cannot:
              </p>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Know who you're talking to (anonymous)</li>
                <li>• Listen to the conversation (encrypted)</li>
                <li>• See call metadata (goes over internet)</li>
              </ul>
              <p className="text-xs text-padauk-gold mt-3">
                ⚠️ But remember: If using cellular data, they still know your location!
                Use WiFi + VPN for best protection.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Device Security */}
      <div className="card">
        <button 
          onClick={() => toggle('device')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">📱</span>
            <span className="font-semibold text-white">Device Security</span>
          </div>
          <svg className={`w-5 h-5 text-gray-400 transition-transform ${expanded === 'device' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {expanded === 'device' && (
          <div className="mt-4 pt-4 border-t border-midnight-600 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Essential Settings</h4>
                <ul className="text-sm text-gray-400 space-y-2">
                  <li>✓ Use strong device password (not fingerprint/face)</li>
                  <li>✓ Enable full disk encryption</li>
                  <li>✓ Disable lock screen notifications</li>
                  <li>✓ Use "duress password" apps if available</li>
                  <li>✓ Disable cloud backup for sensitive apps</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-white">If Detained</h4>
                <ul className="text-sm text-gray-400 space-y-2">
                  <li>⚡ Power off phone immediately if possible</li>
                  <li>🔒 Don't unlock with biometrics under duress</li>
                  <li>🗑️ Know how to quickly wipe sensitive apps</li>
                  <li>📵 Consider using a separate "protest phone"</li>
                  <li>💾 Keep backups in safe location</li>
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-padauk-gold/10 border border-padauk-gold/30">
              <h4 className="font-semibold text-padauk-gold mb-2">🔑 Emergency Wipe</h4>
              <p className="text-sm text-gray-400">
                Consider setting up remote wipe capability. If your device is seized, 
                you can remotely delete all data. Some options:
              </p>
              <ul className="text-sm text-gray-400 mt-2 space-y-1">
                <li>• Android: Find My Device (Google)</li>
                <li>• iPhone: Find My iPhone</li>
                <li>• Better: Use apps like "Wasted" for automatic wipe triggers</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Network Security */}
      <div className="card">
        <button 
          onClick={() => toggle('network')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">🌐</span>
            <span className="font-semibold text-white">Network & VPN</span>
          </div>
          <svg className={`w-5 h-5 text-gray-400 transition-transform ${expanded === 'network' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {expanded === 'network' && (
          <div className="mt-4 pt-4 border-t border-midnight-600 space-y-4">
            <div className="p-4 rounded-lg bg-midnight-700">
              <h4 className="font-semibold text-white mb-3">Recommended VPNs</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-jade font-medium">ProtonVPN</p>
                  <p className="text-gray-500">Free tier available, Swiss privacy laws</p>
                </div>
                <div>
                  <p className="text-jade font-medium">Mullvad</p>
                  <p className="text-gray-500">No email needed, accepts cash</p>
                </div>
                <div>
                  <p className="text-jade font-medium">IVPN</p>
                  <p className="text-gray-500">Strong privacy policy</p>
                </div>
                <div>
                  <p className="text-jade font-medium">Tor Browser</p>
                  <p className="text-gray-500">Maximum anonymity (slower)</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-padauk-crimson/10 border border-padauk-crimson/30">
              <h4 className="font-semibold text-padauk-crimson mb-2">⚠️ VPNs to Avoid</h4>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Free VPNs from unknown companies (may log data)</li>
                <li>• VPNs based in countries with surveillance laws</li>
                <li>• VPNs that require real identity to sign up</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Summary in Burmese */}
      <div className="card bg-padauk-gold/10 border-padauk-gold/30">
        <h3 className="font-bold text-padauk-gold mb-4">🇲🇲 အကျဉ်းချုပ် (Summary)</h3>
        <div className="text-sm text-gray-300 space-y-3">
          <p>
            <strong>Padauk</strong> က သင့်ရဲ့ <strong>identity</strong> နဲ့ <strong>messages</strong> ကို ကာကွယ်ပေးပါတယ်။
          </p>
          <p>
            ဒါပေမယ့် <strong className="text-padauk-crimson">cellular network</strong> သုံးရင် 
            <strong className="text-padauk-crimson"> location</strong> ကို track လုပ်လို့ရသေးတယ်။
          </p>
          <p className="text-jade">
            <strong>အကောင်းဆုံး</strong>: Airplane Mode + WiFi + VPN သုံးပါ။
          </p>
          <p>
            <strong>ဖုန်းခေါ်ဆိုမှု</strong>: ပုံမှန် phone call မသုံးပါနဲ့။ Padauk voice call သုံးပါ။
          </p>
        </div>
      </div>
    </div>
  );
}

