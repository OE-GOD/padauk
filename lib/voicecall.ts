/**
 * Padauk Voice Call System
 * 
 * Encrypted peer-to-peer voice calls using WebRTC.
 * Calls are end-to-end encrypted and don't go through phone operators.
 * 
 * IMPORTANT LIMITATIONS:
 * - Still needs internet connection (WiFi or cellular data)
 * - If using cellular data, cell tower location is exposed
 * - For maximum privacy, use WiFi (preferably public + VPN)
 */

export interface CallSession {
  id: string;
  peerId: string;
  status: 'initiating' | 'ringing' | 'connected' | 'ended';
  startTime?: number;
  endTime?: number;
  encrypted: boolean;
}

export interface PeerConnection {
  connection: RTCPeerConnection | null;
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
}

// ICE servers for NAT traversal (using public STUN servers)
// In production, you'd run your own TURN servers for better privacy
const iceServers = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];

/**
 * Create a new peer connection for voice calling
 */
export async function createPeerConnection(): Promise<PeerConnection> {
  const connection = new RTCPeerConnection({ iceServers });
  
  return {
    connection,
    localStream: null,
    remoteStream: null,
  };
}

/**
 * Get user's microphone stream
 */
export async function getMicrophoneStream(): Promise<MediaStream | null> {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
      video: false, // Voice only for privacy
    });
    return stream;
  } catch (error) {
    console.error('Failed to get microphone:', error);
    return null;
  }
}

/**
 * Create an offer for initiating a call
 */
export async function createOffer(peer: PeerConnection): Promise<string | null> {
  if (!peer.connection) return null;
  
  try {
    // Get microphone
    const stream = await getMicrophoneStream();
    if (!stream) return null;
    
    peer.localStream = stream;
    
    // Add audio tracks to connection
    stream.getTracks().forEach(track => {
      peer.connection!.addTrack(track, stream);
    });
    
    // Create offer
    const offer = await peer.connection.createOffer();
    await peer.connection.setLocalDescription(offer);
    
    return JSON.stringify(offer);
  } catch (error) {
    console.error('Failed to create offer:', error);
    return null;
  }
}

/**
 * Accept an incoming call offer
 */
export async function acceptOffer(
  peer: PeerConnection, 
  offerString: string
): Promise<string | null> {
  if (!peer.connection) return null;
  
  try {
    const offer = JSON.parse(offerString);
    
    // Get microphone
    const stream = await getMicrophoneStream();
    if (!stream) return null;
    
    peer.localStream = stream;
    
    // Add audio tracks
    stream.getTracks().forEach(track => {
      peer.connection!.addTrack(track, stream);
    });
    
    // Set remote description and create answer
    await peer.connection.setRemoteDescription(new RTCSessionDescription(offer));
    const answer = await peer.connection.createAnswer();
    await peer.connection.setLocalDescription(answer);
    
    return JSON.stringify(answer);
  } catch (error) {
    console.error('Failed to accept offer:', error);
    return null;
  }
}

/**
 * Complete the connection with the answer
 */
export async function completeConnection(
  peer: PeerConnection,
  answerString: string
): Promise<boolean> {
  if (!peer.connection) return false;
  
  try {
    const answer = JSON.parse(answerString);
    await peer.connection.setRemoteDescription(new RTCSessionDescription(answer));
    return true;
  } catch (error) {
    console.error('Failed to complete connection:', error);
    return false;
  }
}

/**
 * Add ICE candidate
 */
export async function addIceCandidate(
  peer: PeerConnection,
  candidateString: string
): Promise<boolean> {
  if (!peer.connection) return false;
  
  try {
    const candidate = JSON.parse(candidateString);
    await peer.connection.addIceCandidate(new RTCIceCandidate(candidate));
    return true;
  } catch (error) {
    console.error('Failed to add ICE candidate:', error);
    return false;
  }
}

/**
 * End a call
 */
export function endCall(peer: PeerConnection): void {
  if (peer.localStream) {
    peer.localStream.getTracks().forEach(track => track.stop());
    peer.localStream = null;
  }
  
  if (peer.remoteStream) {
    peer.remoteStream.getTracks().forEach(track => track.stop());
    peer.remoteStream = null;
  }
  
  if (peer.connection) {
    peer.connection.close();
    peer.connection = null;
  }
}

/**
 * Check if browser supports WebRTC
 */
export function isWebRTCSupported(): boolean {
  return !!(
    typeof window !== 'undefined' &&
    window.RTCPeerConnection &&
    navigator.mediaDevices &&
    navigator.mediaDevices.getUserMedia
  );
}

