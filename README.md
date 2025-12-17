# 🌺 Padauk - Zero-Knowledge Anonymous Messaging

**Padauk** (ပိတောက်) is a secure, anonymous messaging system that uses zero-knowledge proofs to protect user identities. Named after Myanmar's national flower - a symbol of resilience and resistance.

## 🛡️ Why Padauk?

In countries under authoritarian regimes, phone operators can be compelled to reveal user data, leading to arrests and persecution of activists and ordinary citizens. Padauk addresses this by:

1. **No Identity Collection** - Unlike phone operators, we never collect your real identity
2. **Zero-Knowledge Authentication** - Prove you're a valid user without revealing WHO you are
3. **End-to-End Encryption** - Messages are encrypted on your device; the server sees only ciphertext
4. **No Phone Numbers** - No SIM registration, no tracking
5. **Nullifier System** - Prevents spam while maintaining anonymity

## 🔐 How It Works

### The Problem with Traditional Systems

```
Traditional Phone System:
├── SIM Registration → Your name, ID, address
├── Call Records → Who you called, when, duration
├── Location Data → Cell tower tracking
└── Government Access → All of the above can be seized
```

### Padauk's Solution

```
Padauk System:
├── Identity Commitment → hash(secret) - cannot be reversed
├── Zero-Knowledge Proof → "I am a valid member" (not WHO)
├── Encrypted Messages → Only you and recipients can read
└── No Server Knowledge → Server sees only math, not identities
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📖 Core Concepts

### 1. Identity Commitment

When you create an account, Padauk generates:
- **Trapdoor** - A secret random value (stored locally, encrypted)
- **Nullifier** - Another secret value for preventing double-actions
- **Commitment** - `hash(trapdoor, nullifier)` - This is what's registered publicly

The commitment is like a locked box. Everyone can see the box exists, but only you have the key (your secrets).

### 2. Zero-Knowledge Proofs

When you send a message, you prove:
> "I know a secret that corresponds to one of the commitments in this group"

Without revealing:
> "Which commitment is mine" or "What my secret is"

This is powered by cryptographic circuits (in production, using ZK-SNARKs like Groth16 or PLONK).

### 3. Nullifiers

To prevent spam and double-voting while staying anonymous:
- Each action generates a unique `nullifierHash = hash(nullifier, actionContext)`
- If a nullifier hash is reused, the action is rejected
- But the nullifier hash cannot be linked back to your identity

### 4. End-to-End Encryption

Messages are encrypted using AES-256 with group-derived keys:
```
encryptedMessage = AES.encrypt(message, groupKey)
```

The server stores only encrypted blobs - even if compromised, message contents remain secure.

## 🏗️ Architecture

```
padauk/
├── app/
│   ├── api/
│   │   ├── register/     # Anonymous registration
│   │   ├── messages/     # Encrypted messaging
│   │   └── groups/       # Group management
│   ├── components/
│   │   ├── LandingPage   # Welcome & info
│   │   ├── RegistrationPage  # Identity creation
│   │   └── MessagingPage     # Chat interface
│   └── page.tsx          # Main app
├── lib/
│   ├── identity.ts       # Identity management
│   ├── zkproof.ts        # ZK proof generation/verification
│   ├── encryption.ts     # Message encryption
│   └── store.ts          # Data storage
└── circuits/             # ZK circuits (for production)
```

## ⚠️ Security Considerations

### This Demo vs. Production

| Feature | This Demo | Production Needed |
|---------|-----------|-------------------|
| ZK Proofs | Simulated | Real ZK-SNARKs (Semaphore) |
| Storage | In-memory | Encrypted database |
| Transport | HTTPS | Tor/I2P optional |
| Key Exchange | Derived | Diffie-Hellman |
| Hash Function | SHA-256 | Poseidon (ZK-friendly) |

### For Real Deployment

1. **Use Semaphore Protocol** - Battle-tested ZK identity protocol
2. **Add Tor Support** - Hide IP addresses
3. **Persistent Storage** - With encryption at rest
4. **Distributed Architecture** - Avoid single point of failure
5. **Security Audit** - Professional cryptography review

## 🌏 For Myanmar Users

ဒီ application က သင့်ကို ဘယ်လိုကာကွယ်ပေးလဲ:

1. **ဖုန်းနံပါတ်မလိုပါ** - SIM registration data မရှိပါ
2. **Identity ကို server က မသိပါ** - commitment (hash) ပဲသိတယ်
3. **Messages တွေက encrypted ဖြစ်တယ်** - Server ကမဖတ်နိုင်ပါ
4. **ဘယ်သူလဲဆိုတာ သက်သေပြစရာမလိုပါ** - Zero-knowledge proof သုံးတယ်

**သတိထားရန်**: ဒါက demo version ဖြစ်ပါတယ်။ Production အတွက် ထပ်မံတိုးတက်ဖို့လိုပါတယ်။

## 📚 Further Reading

- [Semaphore Protocol](https://semaphore.pse.dev/) - Production ZK identity
- [ZK-SNARKs Explained](https://z.cash/technology/zksnarks/) - How zero-knowledge proofs work
- [Signal Protocol](https://signal.org/docs/) - End-to-end encryption reference
- [Briar](https://briarproject.org/) - P2P messaging without internet

## 🤝 Contributing

This is an open project for activists and privacy advocates. Contributions welcome:
- Security improvements
- UI/UX enhancements
- Documentation in more languages
- Performance optimizations

## 📄 License

MIT License - Use freely, contribute back.

---

*"The padauk flower blooms brightest after the rains, just as the spirit of the people shines brightest in times of struggle."* 🌺

