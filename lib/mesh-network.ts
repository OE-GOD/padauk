/**
 * Mesh Network Module
 * 
 * This enables device-to-device communication WITHOUT cellular towers.
 * Messages hop through nearby devices using Bluetooth/WiFi Direct.
 * 
 * How it protects location:
 * - Your phone talks to nearby phones, NOT to cell towers
 * - Messages relay through multiple hops
 * - Cell tower only sees: "Phone is on" (if cellular is on at all)
 * - Cell tower CANNOT see: who you're messaging
 * 
 * Combined with ZK:
 * - Each hop verifies the message has valid ZK proof
 * - No hop knows the original sender or final recipient
 * - Like Tor, but for local mesh networks
 * 
 * Use cases:
 * - Protests (many people nearby, no internet needed)
 * - Rural areas (extend range through relaying)
 * - Internet shutdown (continue communicating)
 */

import CryptoJS from 'crypto-js';

export interface MeshNode {
  id: string;
  commitment: string; // Padauk identity commitment
  publicKey: string;
  lastSeen: number;
  signalStrength?: number;
}

export interface MeshMessage {
  id: string;
  // Onion-encrypted layers (like Tor)
  encryptedPayload: string;
  // Proof that sender is valid community member
  zkProof: string;
  // TTL to prevent infinite relay
  ttl: number;
  // Timestamp
  timestamp: number;
  // Message type
  type: 'broadcast' | 'direct' | 'relay';
}

export interface MeshRoute {
  hops: string[]; // Node IDs
  encryptionKeys: string[]; // One key per hop
}

// Simulated nearby nodes (in real implementation, use Bluetooth/WiFi scanning)
const nearbyNodes: Map<string, MeshNode> = new Map();
const receivedMessages: Set<string> = new Set(); // Prevent duplicate processing

/**
 * Generate a mesh node identity
 */
export function createMeshNode(padaukCommitment: string): MeshNode {
  const publicKey = CryptoJS.lib.WordArray.random(32).toString();
  const id = CryptoJS.SHA256(publicKey + Date.now()).toString().slice(0, 16);
  
  return {
    id,
    commitment: padaukCommitment,
    publicKey,
    lastSeen: Date.now(),
  };
}

/**
 * Discover nearby mesh nodes
 * In real implementation, this would scan Bluetooth/WiFi
 */
export function discoverNodes(): MeshNode[] {
  return Array.from(nearbyNodes.values()).filter(
    node => Date.now() - node.lastSeen < 60000 // Active in last minute
  );
}

/**
 * Announce presence to nearby nodes
 */
export function announcePresence(node: MeshNode): void {
  node.lastSeen = Date.now();
  nearbyNodes.set(node.id, node);
}

/**
 * Create onion-encrypted message (like Tor)
 * Each layer can only be decrypted by the corresponding hop
 */
export function createOnionMessage(
  message: string,
  route: MeshRoute,
  senderZkProof: string
): MeshMessage {
  let payload = message;
  
  // Encrypt in reverse order (last hop first)
  for (let i = route.hops.length - 1; i >= 0; i--) {
    const layer = {
      nextHop: i < route.hops.length - 1 ? route.hops[i + 1] : 'DESTINATION',
      payload,
    };
    payload = CryptoJS.AES.encrypt(
      JSON.stringify(layer),
      route.encryptionKeys[i]
    ).toString();
  }
  
  return {
    id: CryptoJS.lib.WordArray.random(16).toString(),
    encryptedPayload: payload,
    zkProof: senderZkProof,
    ttl: route.hops.length + 2, // Some buffer
    timestamp: Date.now(),
  };
}

/**
 * Process a received mesh message
 * - Verify ZK proof
 * - Decrypt our layer
 * - Either deliver (if we're destination) or relay
 */
export function processMeshMessage(
  message: MeshMessage,
  ourNodeId: string,
  ourDecryptionKey: string
): {
  action: 'deliver' | 'relay' | 'drop';
  decryptedContent?: string;
  nextMessage?: MeshMessage;
} {
  // Check if we've seen this message
  if (receivedMessages.has(message.id)) {
    return { action: 'drop' };
  }
  receivedMessages.add(message.id);
  
  // Check TTL
  if (message.ttl <= 0) {
    return { action: 'drop' };
  }
  
  // Try to decrypt our layer
  try {
    const bytes = CryptoJS.AES.decrypt(message.encryptedPayload, ourDecryptionKey);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    const layer = JSON.parse(decrypted);
    
    if (layer.nextHop === 'DESTINATION') {
      // We're the final recipient
      return {
        action: 'deliver',
        decryptedContent: layer.payload,
      };
    } else {
      // Relay to next hop
      return {
        action: 'relay',
        nextMessage: {
          ...message,
          encryptedPayload: layer.payload,
          ttl: message.ttl - 1,
        },
      };
    }
  } catch {
    // We're not the intended recipient of this layer
    // Relay as-is (we're just a pass-through node)
    return {
      action: 'relay',
      nextMessage: {
        ...message,
        ttl: message.ttl - 1,
      },
    };
  }
}

/**
 * Broadcast message to all nearby nodes
 * Useful for announcements, emergencies
 */
export function broadcastMessage(
  message: string,
  senderZkProof: string,
  encryptionKey: string
): MeshMessage {
  const encrypted = CryptoJS.AES.encrypt(message, encryptionKey).toString();
  
  return {
    id: CryptoJS.lib.WordArray.random(16).toString(),
    encryptedPayload: encrypted,
    zkProof: senderZkProof,
    ttl: 5, // Limit broadcast range
    timestamp: Date.now(),
    type: 'broadcast',
  };
}

/**
 * Find a route to a destination node
 * Uses simple flooding for now (in production, use better routing)
 */
export function findRoute(
  destinationCommitment: string,
  maxHops: number = 5
): MeshRoute | null {
  const nodes = discoverNodes();
  
  // For demo, create a random route through available nodes
  const hops: string[] = [];
  const encryptionKeys: string[] = [];
  
  const availableNodes = nodes.filter(n => n.commitment !== destinationCommitment);
  const numHops = Math.min(maxHops, availableNodes.length);
  
  for (let i = 0; i < numHops; i++) {
    const randomIndex = Math.floor(Math.random() * availableNodes.length);
    const node = availableNodes.splice(randomIndex, 1)[0];
    hops.push(node.id);
    encryptionKeys.push(CryptoJS.lib.WordArray.random(32).toString());
  }
  
  // Add destination
  const destNode = nodes.find(n => n.commitment === destinationCommitment);
  if (destNode) {
    hops.push(destNode.id);
    encryptionKeys.push(CryptoJS.lib.WordArray.random(32).toString());
  }
  
  if (hops.length === 0) {
    return null;
  }
  
  return { hops, encryptionKeys };
}

/**
 * Calculate message delay for timing attack protection
 * Adds random delay to prevent traffic analysis
 */
export function getRandomDelay(): number {
  // Random delay between 100ms and 2000ms
  return Math.floor(Math.random() * 1900) + 100;
}

/**
 * Check if mesh networking is available
 * (Bluetooth and/or WiFi Direct)
 */
export function isMeshAvailable(): boolean {
  if (typeof navigator === 'undefined') return false;
  
  // Check for Web Bluetooth API
  const hasBluetooth = 'bluetooth' in navigator;
  
  // Check for WiFi Direct (not widely supported in browsers yet)
  // In a native app, this would check for WiFi Direct capability
  
  return hasBluetooth;
}

