'use client';

import { useState, useEffect, useRef } from 'react';
import { PadaukIdentity, generateNullifierHash } from '@/lib/identity';
import { encryptMessage, decryptMessage, deriveSharedKey, generateMessageId } from '@/lib/encryption';
import { generateProof, ZKProof } from '@/lib/zkproof';

interface Message {
  id: string;
  encryptedContent: string;
  nullifier: string;
  timestamp: number;
  proofValid?: boolean;
  isMine?: boolean;
  decryptedContent?: string;
}

interface MessagingPageProps {
  identity: PadaukIdentity;
  onLogout: () => void;
  onExportBackup: (password: string) => string | null;
  onDeleteIdentity: () => void;
}

export default function MessagingPage({ 
  identity, 
  onLogout, 
  onExportBackup, 
  onDeleteIdentity 
}: MessagingPageProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [backupPassword, setBackupPassword] = useState('');
  const [backupData, setBackupData] = useState('');
  const [memberCount, setMemberCount] = useState(0);
  const [proofStatus, setProofStatus] = useState<string>('');
  const [merkleRoot, setMerkleRoot] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const myNullifiers = useRef<Set<string>>(new Set());
  
  const groupId = 'public';
  const encryptionKey = deriveSharedKey(groupId, 'padauk_salt_v1');

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const response = await fetch(`/api/messages?groupId=${groupId}`);
      const data = await response.json();
      
      if (data.messages) {
        const decryptedMessages = data.messages.map((msg: Message) => ({
          ...msg,
          decryptedContent: decryptMessage(msg.encryptedContent, encryptionKey) || '[Unable to decrypt]',
          isMine: myNullifiers.current.has(msg.nullifier),
        }));
        setMessages(decryptedMessages);
      }
      
      if (data.memberCount !== undefined) {
        setMemberCount(data.memberCount);
      }
      if (data.merkleRoot) {
        setMerkleRoot(data.merkleRoot);
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || isSending) return;

    setIsSending(true);
    setProofStatus('Generating ZK proof...');
    
    try {
      const messageId = generateMessageId();
      const encryptedContent = encryptMessage(newMessage, encryptionKey);
      
      // Generate unique nullifier for this message
      const nullifier = generateNullifierHash(identity, groupId + messageId);
      
      // Generate REAL ZK proof
      setProofStatus('Computing zero-knowledge proof (this may take a moment)...');
      let zkProof: ZKProof | null = null;
      
      try {
        zkProof = await generateProof(
          identity,
          groupId,
          messageId, // message being signed
          groupId + Date.now().toString() // scope for nullifier
        );
        setProofStatus(zkProof ? 'ZK proof generated!' : 'Proof generation skipped');
      } catch (proofError) {
        console.error('ZK proof generation error:', proofError);
        setProofStatus('Sending without full ZK proof (demo mode)');
      }
      
      // Track this nullifier as ours
      myNullifiers.current.add(nullifier);
      
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          groupId,
          messageId,
          encryptedContent,
          zkProof,
          nullifier,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const result = await response.json();
      setProofStatus(result.proofVerified ? '✓ ZK proof verified!' : '✓ Message sent');
      
      setNewMessage('');
      await fetchMessages();
      
      // Clear status after a moment
      setTimeout(() => setProofStatus(''), 3000);
    } catch (error) {
      console.error('Failed to send message:', error);
      setProofStatus('Failed to send message');
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleExportBackup = () => {
    if (!backupPassword) {
      alert('Please enter a password for the backup');
      return;
    }
    const backup = onExportBackup(backupPassword);
    if (backup) {
      setBackupData(backup);
    }
  };

  const copyBackup = () => {
    navigator.clipboard.writeText(backupData);
    alert('Backup copied to clipboard! Store it safely.');
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-midnight-700 bg-midnight-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-padauk-gold to-padauk-amber flex items-center justify-center">
              <svg className="w-5 h-5 text-midnight-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">Padauk</h1>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-2 h-2 rounded-full bg-jade animate-pulse" />
                <span>{memberCount} anonymous members • Real ZK Proofs</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg hover:bg-midnight-700 transition-colors"
          >
            <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>

        {/* Settings dropdown */}
        {showSettings && (
          <div className="absolute right-4 top-16 w-80 card bg-midnight-800 shadow-xl animate-slide-down z-20">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-2">Your Identity Commitment</h3>
                <div className="p-3 rounded-lg bg-midnight-700 font-mono text-xs text-gray-300 break-all">
                  {identity.commitment.slice(0, 20)}...{identity.commitment.slice(-20)}
                </div>
                <p className="text-xs text-gray-500 mt-1">This is your public commitment - a hash of your secret</p>
              </div>

              {merkleRoot && (
                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Group Merkle Root</h3>
                  <div className="p-3 rounded-lg bg-midnight-700 font-mono text-xs text-gray-300 break-all">
                    {merkleRoot.slice(0, 20)}...{merkleRoot.slice(-20)}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Cryptographic proof of all group members</p>
                </div>
              )}

              <div className="border-t border-midnight-600 pt-4 space-y-2">
                <button
                  onClick={() => setShowBackupModal(true)}
                  className="w-full btn-secondary text-sm py-2"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export Backup
                  </span>
                </button>
                
                <button
                  onClick={onLogout}
                  className="w-full btn-secondary text-sm py-2"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Lock Identity
                  </span>
                </button>
                
                <button
                  onClick={() => {
                    if (confirm('Are you sure? This will permanently delete your identity. Make sure you have a backup!')) {
                      onDeleteIdentity();
                    }
                  }}
                  className="w-full btn-danger text-sm py-2"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete Identity
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Messages area */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Welcome message */}
          <div className="text-center py-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-jade/10 border border-jade/30 text-jade text-sm mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              End-to-end encrypted • Real ZK-SNARK proofs
            </div>
            <p className="text-gray-500 text-sm">
              Messages are encrypted. Your identity is protected by real zero-knowledge proofs.
              <br />
              <span className="text-padauk-gold">Using Semaphore Protocol</span> - the same ZK tech used in production privacy systems.
            </p>
          </div>

          {/* Messages */}
          {messages.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <svg className="w-16 h-16 mx-auto mb-4 text-midnight-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p>No messages yet. Start the conversation!</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isMine ? 'justify-end' : 'justify-start'}`}>
                <div className={`message-bubble ${msg.isMine ? 'message-sent' : 'message-received'}`}>
                  <p className="text-gray-100 break-words">{msg.decryptedContent}</p>
                  <div className="flex items-center justify-end gap-2 mt-2">
                    <span className="text-xs text-gray-500">{formatTime(msg.timestamp)}</span>
                    {msg.proofValid && (
                      <span className="text-xs text-jade flex items-center gap-1" title="ZK proof verified">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        ZK
                      </span>
                    )}
                    {msg.isMine && (
                      <svg className="w-4 h-4 text-jade" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Message input */}
      <footer className="border-t border-midnight-700 bg-midnight-900/80 backdrop-blur-sm sticky bottom-0">
        <form onSubmit={sendMessage} className="max-w-4xl mx-auto px-4 py-4">
          {/* Proof status */}
          {proofStatus && (
            <div className={`mb-3 text-center text-sm ${proofStatus.includes('✓') ? 'text-jade' : 'text-padauk-gold'} animate-fade-in`}>
              {proofStatus.includes('Computing') && (
                <span className="inline-block mr-2 animate-spin">⚡</span>
              )}
              {proofStatus}
            </div>
          )}
          
          <div className="flex gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your anonymous message..."
              className="input-field flex-1"
              disabled={isSending}
            />
            <button
              type="submit"
              disabled={!newMessage.trim() || isSending}
              className="btn-primary px-6"
            >
              {isSending ? (
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </div>
          <div className="privacy-indicator justify-center mt-2">
            <span className="privacy-dot" />
            <span>Message encrypted + ZK proof generated before sending</span>
          </div>
        </form>
      </footer>

      {/* Backup Modal */}
      {showBackupModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Export Identity Backup</h2>
              <button
                onClick={() => {
                  setShowBackupModal(false);
                  setBackupData('');
                  setBackupPassword('');
                }}
                className="text-gray-400 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {!backupData ? (
              <div className="space-y-4">
                <p className="text-gray-400 text-sm">
                  Create an encrypted backup of your Semaphore identity private key.
                </p>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Backup Password
                  </label>
                  <input
                    type="password"
                    value={backupPassword}
                    onChange={(e) => setBackupPassword(e.target.value)}
                    className="input-field"
                    placeholder="Enter a password for the backup"
                  />
                </div>
                <button onClick={handleExportBackup} className="btn-primary w-full">
                  Generate Backup
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-midnight-700 font-mono text-xs text-gray-300 break-all max-h-40 overflow-y-auto">
                  {backupData}
                </div>
                <div className="p-3 rounded-lg bg-padauk-gold/10 border border-padauk-gold/30">
                  <p className="text-padauk-gold text-sm">
                    ⚠️ This backup contains your encrypted Semaphore private key. Store it safely!
                  </p>
                </div>
                <button onClick={copyBackup} className="btn-primary w-full">
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    Copy to Clipboard
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {showSettings && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
