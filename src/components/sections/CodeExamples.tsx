"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Shield, Layers, Key, Package, FileCheck, Lock, GitMerge, Code, GitBranch } from "lucide-react";
import mermaid from "mermaid";

// Initialize mermaid with dark theme
mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  themeVariables: {
    primaryColor: "#00d4ff",
    primaryTextColor: "#ffffff",
    primaryBorderColor: "#00d4ff",
    lineColor: "#5c6370",
    secondaryColor: "#1a1a2e",
    tertiaryColor: "#0a0a0f",
    background: "#0a0a0f",
    mainBkg: "#1a1a2e",
    secondBkg: "#0f0f1a",
    border1: "#2a2a3e",
    border2: "#3a3a4e",
    arrowheadColor: "#00d4ff",
    fontFamily: "JetBrains Mono, monospace",
    fontSize: "14px",
    textColor: "#e0e0e0",
    nodeTextColor: "#ffffff",
  },
  flowchart: {
    curve: "basis",
    padding: 20,
    htmlLabels: true,
    useMaxWidth: true,
  },
  sequence: {
    useMaxWidth: true,
    boxTextMargin: 10,
    noteMargin: 15,
    mirrorActors: false,
  },
});

// Mermaid diagram component
function MermaidDiagram({ chart, id }: { chart: string; id: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!containerRef.current) return;

      try {
        const uniqueId = `mermaid-${id}-${Date.now()}`;
        const { svg } = await mermaid.render(uniqueId, chart);
        setSvg(svg);
        setError(null);
      } catch (err) {
        console.error("Mermaid rendering error:", err);
        setError("Failed to render diagram");
      }
    };

    renderDiagram();
  }, [chart, id]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-[var(--foreground-tertiary)]">
        {error}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full overflow-x-auto p-4 flex items-center justify-center min-h-[400px] [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

const codeExamples = [
  {
    id: "hybrid-kem",
    label: "Hybrid KEM",
    icon: Shield,
    description: "X25519 + ML-KEM-768 post-quantum key encapsulation",
    filename: "hybrid-kem-settlement.ts",
    code: `import {
  HybridKem,
  MlDsaSigner,
  KyberKem,
  ML_KEM_SIZES,
  ML_DSA_SIZES,
} from '@psavelis/enterprise-blockchain/mpc';
import { createCipheriv, createDecipheriv, randomBytes, hkdfSync, createHash } from 'node:crypto';

// ─────────────────────────────────────────────────────────────────
// Hybrid KEM: X25519 + ML-KEM-768 (NIST FIPS 203)
// Break-both security: attacker must compromise BOTH channels
// ─────────────────────────────────────────────────────────────────

const hybridKem = new HybridKem();

// Receiver generates long-term key pairs (published to directory)
const receiverKeys = hybridKem.generateKeyPairs();
// receiverKeys.x25519.publicKey: 32 bytes (classical)
// receiverKeys.kyber.publicKey: 1,184 bytes (post-quantum)

// Sender encapsulates session key via BOTH channels
const encap = hybridKem.encapsulate(
  receiverKeys.x25519.publicKey,
  receiverKeys.kyber.publicKey,
);
// encap.combinedKey = HKDF-SHA256(x25519_shared || kyber_shared)
// encap.auditCommitment = SHA-256 hash for audit trail

// Domain-separated HKDF for AES key derivation
const HKDF_SALT = createHash('sha256')
  .update('enterprise-blockchain:settlement-v1')
  .digest();

const aesKey = Buffer.from(hkdfSync(
  'sha256',
  encap.combinedKey,
  HKDF_SALT,
  'payment-instruction-001',
  32,
));

// AES-256-GCM encryption
const iv = randomBytes(12);
const cipher = createCipheriv('aes-256-gcm', aesKey, iv);
const ciphertext = Buffer.concat([
  cipher.update(JSON.stringify(payload)),
  cipher.final(),
]);
const authTag = cipher.getAuthTag();

// Receiver decapsulates and decrypts
const decap = hybridKem.decapsulate(
  receiverKeys.x25519.privateKey,
  receiverKeys.kyber.secretKey,
  encap.x25519EphemeralPublicKeyDer,
  encap.kyberCiphertext,
);

const recoveredKey = Buffer.from(hkdfSync(
  'sha256',
  decap.combinedKey,
  HKDF_SALT,
  'payment-instruction-001',
  32,
));

const decipher = createDecipheriv('aes-256-gcm', recoveredKey, iv);
decipher.setAuthTag(authTag);
const plaintext = Buffer.concat([
  decipher.update(ciphertext),
  decipher.final(),
]);

// ─────────────────────────────────────────────────────────────────
// ML-DSA-65 Signatures (NIST FIPS 204)
// ─────────────────────────────────────────────────────────────────

const signer = new MlDsaSigner();

// Generate signing keypair (pk=1,952B, sk=4,032B)
const signingKeys = signer.generateKeyPair('ml-dsa-65');

// Sign message
const message = Buffer.from(JSON.stringify(payload));
const sigResult = signer.sign(message, signingKeys.secretKey, 'ml-dsa-65');
// sigResult.signature: 3,309 bytes
// sigResult.auditCommitment: SHA-256 for audit trail

// Verify signature
const isValid = signer.verify(
  message,
  sigResult.signature,
  signingKeys.publicKey,
  'ml-dsa-65',
);

// ─────────────────────────────────────────────────────────────────
// Standalone ML-KEM-768 (without X25519 hybrid)
// ─────────────────────────────────────────────────────────────────

const kyber = new KyberKem();
const kyberKeys = kyber.generateKeyPair('ml-kem-768');
const kyberEncap = kyber.encapsulate(kyberKeys.publicKey, 'ml-kem-768');
const kyberDecap = kyber.decapsulate(
  kyberEncap.ciphertext,
  kyberKeys.secretKey,
  'ml-kem-768',
);
// kyberEncap.sharedSecret === kyberDecap.sharedSecret`,
    diagram: `sequenceDiagram
    participant Sender
    participant Receiver
    participant HybridKEM
    participant HKDF
    participant AES-GCM

    Note over Sender,Receiver: Phase 1: Key Generation
    Receiver->>HybridKEM: generateKeyPairs()
    HybridKEM-->>Receiver: X25519 + ML-KEM-768 keypairs

    Note over Sender,Receiver: Phase 2: Encapsulation
    Sender->>HybridKEM: encapsulate(x25519Pub, kyberPub)
    HybridKEM->>HybridKEM: X25519 DH exchange
    HybridKEM->>HybridKEM: ML-KEM-768 encapsulation
    HybridKEM-->>Sender: combinedKey + auditCommitment

    Sender->>HKDF: derive AES key (SHA-256)
    HKDF-->>Sender: 256-bit AES key

    Sender->>AES-GCM: encrypt(payload)
    AES-GCM-->>Sender: ciphertext + authTag

    Note over Sender,Receiver: Phase 3: Decapsulation
    Sender-->>Receiver: ephemeralPub + kyberCiphertext + encrypted
    Receiver->>HybridKEM: decapsulate(privKeys, ciphertext)
    HybridKEM-->>Receiver: combinedKey (identical)
    Receiver->>HKDF: derive AES key
    Receiver->>AES-GCM: decrypt(ciphertext)
    AES-GCM-->>Receiver: plaintext

    Note over Sender,Receiver: ML-DSA-65 Signatures
    Sender->>MlDsaSigner: sign(message, secretKey)
    MlDsaSigner-->>Sender: 3,309-byte signature
    Receiver->>MlDsaSigner: verify(message, sig, pubKey)
    MlDsaSigner-->>Receiver: isValid: true`,
  },
  {
    id: "stark-settlement",
    label: "STARK Settlement",
    icon: Layers,
    description: "Multi-rail settlement with recursive proof aggregation",
    filename: "stark-cross-border-settlement.ts",
    code: `import {
  createDefaultContext,
  createProductionContext,
  createTestContext,
  LedgerService,
  AggregatorService,
  SettlementService,
  MockSolanaAdapter,
  MockBitcoinAdapter,
  FiatMockAdapter,
} from '@psavelis/enterprise-blockchain/stark-settlement';

// ─────────────────────────────────────────────────────────────────
// Context Configuration Options
// ─────────────────────────────────────────────────────────────────

// Demo context: 4x2 = 8 transactions per block
const demoCtx = createDefaultContext({
  tier1BatchSize: 4,
  tier2BatchSize: 2,
});

// Test context: 2x2 = 4 transactions per block
const testCtx = createTestContext();

// Production context: 128x64 = 8,192 transactions per block
const prodCtx = createProductionContext({
  proverEndpoint: 'localhost:10000',
  cairoArtifactsPath: './cairo/artifacts',
});

// ─────────────────────────────────────────────────────────────────
// Phase 1: Key Ceremony and Account Setup
// ─────────────────────────────────────────────────────────────────

const ctx = demoCtx;
const ledger = new LedgerService(ctx);
const aggregator = new AggregatorService(ctx);
const settler = new SettlementService(ctx);

// Setup external chain adapters
settler.setSolanaAdapter(new MockSolanaAdapter(ctx.clock));
settler.setBitcoinAdapter(new MockBitcoinAdapter(ctx.clock));
settler.setFiatAdapter(new FiatMockAdapter(ctx.clock));

// Generate ML-DSA-65 keypairs for participants
const bankAKeys = ctx.dilithium.generateKeyPair();
const bankBKeys = ctx.dilithium.generateKeyPair();

// Create mirror accounts for each asset type
const bankASol = await ledger.createAccount({
  externalAddress: 'bank-a-sol-address',
  assetType: 'SOL',
  initialBalance: 10_000_000_000n, // 10 SOL
  metadata: { owner: 'Bank-A Singapore' },
});

const bankBSol = await ledger.createAccount({
  externalAddress: 'bank-b-sol-address',
  assetType: 'SOL',
  initialBalance: 0n,
  metadata: { owner: 'Bank-B London' },
});

// ─────────────────────────────────────────────────────────────────
// Phase 2: Submit Signed Transactions
// ─────────────────────────────────────────────────────────────────

// Each transaction generates a base STARK proof
const txResult = await ledger.submitTransaction({
  type: 'transfer',
  fromAccountId: bankASol.id,
  toAccountId: bankBSol.id,
  assetType: 'SOL',
  amount: 1_000_000_000n, // 1 SOL
  signerSecretKey: bankAKeys.secretKey,
  signerPublicKey: bankAKeys.publicKey,
  metadata: {
    reference: 'XBORDER-0001',
    corridor: 'Singapore -> London',
  },
});
// txResult.baseProof.proofId
// txResult.baseProof.preStateRoot
// txResult.baseProof.postStateRoot

// ─────────────────────────────────────────────────────────────────
// Phase 3: Recursive Proof Aggregation
// ─────────────────────────────────────────────────────────────────

const batchSizes = aggregator.getBatchSizes();
// { tier1: 4, tier2: 2, totalTxsPerBlock: 8 }

const aggregation = await aggregator.processAggregation();
// aggregation.tier1ProofsGenerated
// aggregation.baseProofsProcessed
// aggregation.blockGenerated

if (aggregation.blockGenerated) {
  const blockProof = aggregation.blockProof;
  // blockProof.blockProofId
  // blockProof.blockNumber
  // blockProof.txCount
  // blockProof.stateRoot
  // blockProof.finalProof (bytes)
  // blockProof.idempotencyKeys

  // Verify block proof
  const isValid = await aggregator.verifyBlockProof(blockProof);

  // ─────────────────────────────────────────────────────────────────
  // Phase 4: Multi-Rail Settlement
  // ─────────────────────────────────────────────────────────────────

  const settlement = await settler.settleAllRails(blockProof);
  // settlement.allSucceeded
  // settlement.results[]: { assetType, success, result }

  for (const result of settlement.results) {
    if (result.assetType === 'SOL' && result.success) {
      // result.result.signature, slot, fee
    }
    if (result.assetType === 'BTC' && result.success) {
      // result.result.txid, fee
    }
    if (result.assetType === 'USD' && result.success) {
      // result.result.iso20022MessageId, settlementDate
    }
  }
}`,
    diagram: `flowchart TB
    subgraph Setup["Phase 1: Key Ceremony"]
        KC[ML-DSA-65 Key Generation]
        BA[Bank A Keys]
        BB[Bank B Keys]
        KC --> BA & BB
    end

    subgraph Accounts["Mirror Accounts"]
        SOL_A[Bank A SOL Account<br/>10 SOL]
        SOL_B[Bank B SOL Account<br/>0 SOL]
    end

    subgraph Ledger["Phase 2: Ledger Service"]
        TX[Submit Transaction<br/>1 SOL Transfer]
        BP[Base STARK Proof]
        TX --> BP
    end

    subgraph Aggregation["Phase 3: Recursive Aggregation"]
        direction TB
        BP1[Base Proof 1]
        BP2[Base Proof 2]
        BP3[Base Proof 3]
        BP4[Base Proof 4]
        T1[Tier-1 Proof]
        BP1 & BP2 & BP3 & BP4 --> T1

        T1A[Tier-1 Proof A]
        T1B[Tier-1 Proof B]
        BLOCK[Block Proof<br/>8,192 TXs/block]
        T1A & T1B --> BLOCK
    end

    subgraph Settlement["Phase 4: Multi-Rail Settlement"]
        direction LR
        SOLANA[Solana Adapter]
        BITCOIN[Bitcoin Adapter]
        FIAT[ISO 20022 Fiat]
    end

    Setup --> Accounts
    Accounts --> Ledger
    Ledger --> Aggregation
    Aggregation --> Settlement

    style Setup fill:#1a1a2e,stroke:#00d4ff
    style Accounts fill:#1a1a2e,stroke:#00d4ff
    style Ledger fill:#1a1a2e,stroke:#00d4ff
    style Aggregation fill:#1a1a2e,stroke:#00d4ff
    style Settlement fill:#1a1a2e,stroke:#00d4ff`,
  },
  {
    id: "mpc-auction",
    label: "MPC Auction",
    icon: Key,
    description: "Sealed-bid auction with Shamir secret sharing",
    filename: "mpc-sealed-bid-auction.ts",
    code: `import {
  MPCEngine,
  InMemoryResourceQuotaManager,
  DEFAULT_QUOTA_CONFIG,
} from '@psavelis/enterprise-blockchain/mpc';

// ─────────────────────────────────────────────────────────────────
// MPC Engine Configuration
// ─────────────────────────────────────────────────────────────────

// Basic engine (no resource limits)
const basicEngine = new MPCEngine();

// Production engine with resource quotas
const quotaManager = new InMemoryResourceQuotaManager({
  maxSessionsPerParty: 100,
  maxTotalSessions: 1000,
  sessionTtlMs: 5 * 60 * 1000, // 5 minutes
  maxMemoryBytes: 10 * 1024 * 1024, // 10MB
});

const engine = new MPCEngine({ quotaManager });

// ─────────────────────────────────────────────────────────────────
// Party Registration
// ─────────────────────────────────────────────────────────────────

const parties = [
  { id: 'supplier-a', name: 'Nordic Steel', endpoint: 'node-a.example.com' },
  { id: 'supplier-b', name: 'Baltic Alloys', endpoint: 'node-b.example.com' },
  { id: 'supplier-c', name: 'Rhine Components', endpoint: 'node-c.example.com' },
];

parties.forEach(party => engine.registerParty(party));
const partyIds = parties.map(p => p.id);

// ─────────────────────────────────────────────────────────────────
// Sealed-Bid Auction: Secret Sharing
// ─────────────────────────────────────────────────────────────────

// Each supplier's secret bid (NEVER revealed to other parties)
const secretBids = {
  'supplier-a': 425_000,
  'supplier-b': 389_000,
  'supplier-c': 412_000,
};

// Split each bid into n additive shares
// Any strict subset reveals NOTHING about the secret
for (const [bidderId, amount] of Object.entries(secretBids)) {
  const shares = engine.splitSecret(amount, partyIds);
  // shares[i].partyId, shareIndex, shareCount, value, nonce, commitment

  for (const share of shares) {
    engine.submitShare('bid-' + bidderId, share);
    // Commitment verification happens automatically
    // Replay attack prevention via nonce tracking
  }
}

// ─────────────────────────────────────────────────────────────────
// Computation: Sum Operation
// ─────────────────────────────────────────────────────────────────

const results = partyIds.map(bidderId => {
  const computationId = 'bid-' + bidderId;

  // Reconstruct from shares (verifies commitments first)
  const result = engine.compute(computationId, 'sum');
  // result.aggregate: reconstructed value
  // result.integrityProof: SHA-256 of computation

  // Explicit integrity verification
  const integrityOk = engine.verifyIntegrity(computationId);

  // Release computation resources
  engine.releaseComputation(computationId);

  return {
    bidderId,
    reconstructedBid: result.aggregate,
    integrityOk,
    proof: result.integrityProof,
  };
});

// Determine winner (lowest bid)
const winner = results.reduce((min, r) =>
  r.reconstructedBid < min.reconstructedBid ? r : min
);

// ─────────────────────────────────────────────────────────────────
// Threshold Computation (alternative)
// ─────────────────────────────────────────────────────────────────

// Check if aggregated value exceeds threshold
const thresholdResult = engine.compute('combined-risk', 'threshold', {
  threshold: 1_000_000,
});
// thresholdResult.exceeded: boolean

// ─────────────────────────────────────────────────────────────────
// Resource Management
// ─────────────────────────────────────────────────────────────────

// Get current resource usage
const usage = engine.getResourceUsage();
// usage.totalSessions, sessionsByParty, estimatedMemoryBytes

// Expire stale sessions (run periodically)
const expiredCount = engine.expireStaleSessions();`,
    diagram: `flowchart TB
    subgraph Parties["Registered Parties"]
        P1[Nordic Steel<br/>supplier-a]
        P2[Baltic Alloys<br/>supplier-b]
        P3[Rhine Components<br/>supplier-c]
    end

    subgraph Bids["Secret Bids"]
        B1[425,000]
        B2[389,000]
        B3[412,000]
    end

    subgraph Splitting["Shamir Secret Sharing"]
        direction TB
        SS[splitSecret n shares]
        S1[Share 1]
        S2[Share 2]
        S3[Share 3]
        SS --> S1 & S2 & S3
        Note1[Any subset reveals<br/>NOTHING about secret]
    end

    subgraph MPC["MPC Engine"]
        SM[submitShare]
        CV[Commitment Verification]
        RP[Replay Prevention]
        SM --> CV --> RP
    end

    subgraph Computation["Secure Computation"]
        SUM[compute: sum]
        VER[verifyIntegrity]
        REC[Reconstruct Values]
        SUM --> VER --> REC
    end

    subgraph Result["Winner Determination"]
        W[Baltic Alloys WINS<br/>Lowest: 389,000]
    end

    Parties --> Bids
    Bids --> Splitting
    Splitting --> MPC
    MPC --> Computation
    Computation --> Result

    style Parties fill:#1a1a2e,stroke:#00d4ff
    style Bids fill:#1a1a2e,stroke:#e06c75
    style Splitting fill:#1a1a2e,stroke:#98c379
    style MPC fill:#1a1a2e,stroke:#c678dd
    style Computation fill:#1a1a2e,stroke:#61afef
    style Result fill:#1a1a2e,stroke:#00d4ff`,
  },
  {
    id: "hsm-envelope",
    label: "HSM Encryption",
    icon: Lock,
    description: "Envelope encryption with DEK/KEK pattern",
    filename: "hsm-envelope-encryption.ts",
    code: `import {
  HsmClient,
  AsymmetricKeyService,
  SymmetricKeyService,
  EnvelopeEncryptionService,
  InMemoryKeyStore,
  InMemoryAuditLog,
  FileAuditLog,
  SyslogAuditLog,
  AuditLogFactory,
} from '@psavelis/enterprise-blockchain/hsm';
import { randomBytes } from 'node:crypto';

// ─────────────────────────────────────────────────────────────────
// HSM Client (Facade API)
// ─────────────────────────────────────────────────────────────────

const hsm = new HsmClient();

// Initialize HSM slot (PKCS#11 style)
hsm.initialize({
  slotId: 'tradefin-kms-hsm-01',
  label: 'TradeFin KMS HSM',
});
// Throws if already initialized or invalid config

// ─────────────────────────────────────────────────────────────────
// Asymmetric Key Operations (RSA-OAEP)
// ─────────────────────────────────────────────────────────────────

// Generate RSA keypair (private key stays in HSM)
const keypair = hsm.generateKeyPair('signing-key-2026');
// keypair.publicKeyPem: PEM-encoded public key

// Sign data
const signature = hsm.sign('signing-key-2026', 'message to sign');
// signature.signature: base64 signature
// signature.algorithm: 'RSA-SHA256'

// Verify signature
const isValid = hsm.verify('signing-key-2026', 'message to sign', signature.signature);

// Export public key (private never leaves HSM)
const publicKeyPem = hsm.exportPublicKey('signing-key-2026');

// ─────────────────────────────────────────────────────────────────
// Symmetric Key Operations (AES-256)
// ─────────────────────────────────────────────────────────────────

// Generate KEK (Key Encryption Key)
hsm.generateSymmetricKey('master-kek-2026');

// Wrap/unwrap DEK (Data Encryption Key)
const plaintextDek = Buffer.from(randomBytes(32));
const wrappedDek = hsm.wrapKey(plaintextDek, 'master-kek-2026');
// wrappedDek.kekLabel, wrappedDek, iv, tag, wrappedAt

const unwrappedDek = hsm.unwrapKey(wrappedDek);
// unwrappedDek equals plaintextDek

// ─────────────────────────────────────────────────────────────────
// Envelope Encryption (DEK/KEK Pattern)
// ─────────────────────────────────────────────────────────────────

const document = {
  documentId: 'BOL-2026-NSSEA-00419',
  shipper: 'Northern Star Textile Mills',
  consignee: 'Aquila Retail Group',
  commodity: 'Organic Cotton Fabric',
  declaredValueUsd: 336_000,
};

// Encrypt: generates fresh DEK, wraps with KEK
const { encryptedRecord, wrappedDek: wrapped } = hsm.encryptWithEnvelope(
  'master-kek-2026',
  JSON.stringify(document),
);
// encryptedRecord: { algorithm, ciphertext, iv, tag }
// Store on ledger: { encryptedRecord, wrappedDek }

// Decrypt: unwraps DEK, decrypts data
const decrypted = hsm.decryptWithEnvelope(wrapped, encryptedRecord);
const restored = JSON.parse(decrypted);

// ─────────────────────────────────────────────────────────────────
// Audit Logging Options
// ─────────────────────────────────────────────────────────────────

// View audit log
const auditEntries = hsm.getAuditLog();
// entries[]: { operation, keyLabel, status, timestamp, details }

// Alternative: File-based audit log with hash chaining
const fileAudit = new FileAuditLog('./hsm-audit.jsonl');

// Alternative: Syslog for SIEM integration
const syslogAudit = new SyslogAuditLog({
  host: 'syslog.internal',
  port: 514,
  facility: 'local0',
  appName: 'hsm-kms',
});

// Factory pattern (reads from environment)
const auditLog = AuditLogFactory.create({
  type: process.env.AUDIT_LOG_TYPE, // 'memory' | 'file' | 'syslog'
  filePath: process.env.AUDIT_LOG_PATH,
});`,
    diagram: `flowchart TB
    subgraph Init["HSM Initialization"]
        HSM[HsmClient]
        SLOT[PKCS#11 Slot<br/>tradefin-kms-hsm-01]
        HSM --> SLOT
    end

    subgraph Asymmetric["Asymmetric Operations"]
        direction TB
        GEN[generateKeyPair<br/>RSA-2048]
        SIGN[sign data<br/>RSA-SHA256]
        VERIFY[verify signature]
        EXPORT[exportPublicKey]
        GEN --> SIGN --> VERIFY
        GEN --> EXPORT
    end

    subgraph Symmetric["Symmetric Operations"]
        direction TB
        KEK[Generate KEK<br/>AES-256]
        DEK[Data Encryption Key]
        WRAP[wrapKey DEK]
        UNWRAP[unwrapKey]
        KEK --> WRAP
        DEK --> WRAP
        WRAP --> UNWRAP
    end

    subgraph Envelope["Envelope Encryption"]
        direction TB
        DOC[Document<br/>BOL-2026-NSSEA-00419]
        ENC[encryptWithEnvelope]
        STORE[(Encrypted Record<br/>+ Wrapped DEK)]
        DEC[decryptWithEnvelope]
        PLAIN[Restored Document]
        DOC --> ENC --> STORE --> DEC --> PLAIN
    end

    subgraph Audit["Audit Logging"]
        MEM[InMemoryAuditLog]
        FILE[FileAuditLog<br/>Hash Chaining]
        SYSLOG[SyslogAuditLog<br/>SIEM Integration]
    end

    Init --> Asymmetric & Symmetric
    Symmetric --> Envelope
    Envelope --> Audit

    style Init fill:#1a1a2e,stroke:#00d4ff
    style Asymmetric fill:#1a1a2e,stroke:#c678dd
    style Symmetric fill:#1a1a2e,stroke:#98c379
    style Envelope fill:#1a1a2e,stroke:#e5c07b
    style Audit fill:#1a1a2e,stroke:#61afef`,
  },
  {
    id: "traceability",
    label: "Traceability",
    icon: Package,
    description: "Supply chain tracking with recall assessment",
    filename: "food-recall-response.ts",
    code: `import {
  TraceabilityLedger,
  InMemoryTraceabilityStore,
  RecallAssessor,
} from '@psavelis/enterprise-blockchain/traceability';
import { ConsoleLogger } from '@psavelis/enterprise-blockchain/shared';

// ─────────────────────────────────────────────────────────────────
// Configuration Options
// ─────────────────────────────────────────────────────────────────

// Default: in-memory store, no logging
const basicLedger = new TraceabilityLedger();

// With logging (JSON structured logs)
const logger = new ConsoleLogger('food-recall');
const ledger = new TraceabilityLedger({ logger });

// Custom store implementation (e.g., Fabric World State, SQL)
const customStore = new InMemoryTraceabilityStore();
const customLedger = new TraceabilityLedger({ store: customStore });

// ─────────────────────────────────────────────────────────────────
// Register Product Lots
// ─────────────────────────────────────────────────────────────────

// ProductLot: id, productName, supplier, originCountry, harvestDate, expirationDate
ledger.registerLot({
  id: 'LOT-SPINACH-001',
  productName: 'Baby Spinach',
  supplier: 'Green Valley Farms',
  originCountry: 'ES',
  harvestDate: '2026-02-17',
  expirationDate: '2026-02-27',
});

ledger.registerLot({
  id: 'LOT-SPINACH-002',
  productName: 'Baby Spinach',
  supplier: 'North Ridge Produce',
  originCountry: 'PT',
  harvestDate: '2026-02-18',
  expirationDate: '2026-02-28',
});

// ─────────────────────────────────────────────────────────────────
// Dispatch Shipments (links to lots)
// ─────────────────────────────────────────────────────────────────

// Shipment: id, lotId, from, to, departedAt, receivedAt?
ledger.dispatchShipment({
  id: 'SHIP-101',
  lotId: 'LOT-SPINACH-001',
  from: 'Madrid Consolidation Hub',
  to: 'Rotterdam DC',
  departedAt: '2026-02-19T04:00:00Z',
});

ledger.dispatchShipment({
  id: 'SHIP-102',
  lotId: 'LOT-SPINACH-002',
  from: 'Porto Consolidation Hub',
  to: 'Hamburg DC',
  departedAt: '2026-02-19T06:30:00Z',
});

// ─────────────────────────────────────────────────────────────────
// Record IoT Telemetry (cold-chain monitoring)
// ─────────────────────────────────────────────────────────────────

// TelemetryReading: shipmentId, timestamp, temperatureCelsius, location
ledger.recordTelemetry({
  shipmentId: 'SHIP-101',
  timestamp: '2026-02-19T08:00:00Z',
  temperatureCelsius: 7.9, // BREACH: above threshold!
  location: 'Bayonne',
});

ledger.recordTelemetry({
  shipmentId: 'SHIP-102',
  timestamp: '2026-02-19T09:15:00Z',
  temperatureCelsius: 3.8, // OK: within threshold
  location: 'Salamanca',
});

// ─────────────────────────────────────────────────────────────────
// Automated Recall Assessment
// ─────────────────────────────────────────────────────────────────

// RecallRule: suspectSuppliers[], flaggedLotIds[], maxTemperatureCelsius
const assessment = ledger.assessRecall({
  suspectSuppliers: ['Green Valley Farms'],
  flaggedLotIds: [],
  maxTemperatureCelsius: 5,
});

// RecallAssessment response:
// assessment.impactedLotIds: ['LOT-SPINACH-001']
// assessment.impactedShipmentIds: ['SHIP-101']
// assessment.impactedDestinations: ['Rotterdam DC']
// assessment.reasons: [
//   'Supplier Green Valley Farms was placed under investigation.',
//   'Shipment SHIP-101 exceeded 5C cold-chain limits.'
// ]

// ─────────────────────────────────────────────────────────────────
// Direct RecallAssessor (low-level API)
// ─────────────────────────────────────────────────────────────────

const assessor = new RecallAssessor(customStore, logger);
const directAssessment = assessor.assess({
  suspectSuppliers: [],
  flaggedLotIds: ['LOT-SPINACH-001'], // Explicit QA flag
  maxTemperatureCelsius: 5,
});`,
    diagram: `flowchart TB
    subgraph Lots["Product Lots Registration"]
        LOT1[LOT-SPINACH-001<br/>Green Valley Farms ES]
        LOT2[LOT-SPINACH-002<br/>North Ridge Produce PT]
    end

    subgraph Shipments["Shipment Dispatch"]
        SHIP1[SHIP-101<br/>Madrid → Rotterdam]
        SHIP2[SHIP-102<br/>Porto → Hamburg]
    end

    subgraph Telemetry["IoT Cold-Chain Monitoring"]
        direction TB
        T1[SHIP-101 Reading<br/>7.9°C ⚠️ BREACH]
        T2[SHIP-102 Reading<br/>3.8°C ✓ OK]
    end

    subgraph Recall["Recall Assessment"]
        direction TB
        RULE[RecallRule<br/>• Suspect Suppliers<br/>• Flagged Lots<br/>• Max Temp: 5°C]
        ASSESS[assessRecall]
        RULE --> ASSESS
    end

    subgraph Impact["Impact Analysis"]
        IL[Impacted Lots<br/>LOT-SPINACH-001]
        IS[Impacted Shipments<br/>SHIP-101]
        ID[Impacted Destinations<br/>Rotterdam DC]
        REASONS[Reasons:<br/>• Supplier investigation<br/>• Cold-chain breach]
    end

    LOT1 --> SHIP1
    LOT2 --> SHIP2
    SHIP1 --> T1
    SHIP2 --> T2
    T1 & T2 --> Recall
    Recall --> Impact

    style Lots fill:#1a1a2e,stroke:#98c379
    style Shipments fill:#1a1a2e,stroke:#61afef
    style Telemetry fill:#1a1a2e,stroke:#e5c07b
    style Recall fill:#1a1a2e,stroke:#e06c75
    style Impact fill:#1a1a2e,stroke:#c678dd`,
  },
  {
    id: "credentials",
    label: "Credentials",
    icon: FileCheck,
    description: "Credential verification and clearance evaluation",
    filename: "hospital-staffing-clearance.ts",
    code: `import {
  CredentialRegistry,
  InMemoryCredentialRepository,
  ClearanceEvaluator,
} from '@psavelis/enterprise-blockchain/credentialing';
import { ConsoleLogger } from '@psavelis/enterprise-blockchain/shared';

// ─────────────────────────────────────────────────────────────────
// Configuration Options
// ─────────────────────────────────────────────────────────────────

// Default: in-memory repository, no logging
const basicRegistry = new CredentialRegistry();

// With structured logging
const logger = new ConsoleLogger('credentialing');
const registry = new CredentialRegistry({ logger });

// Custom repository (e.g., Corda vault, SQL database)
const customRepo = new InMemoryCredentialRepository();
const customRegistry = new CredentialRegistry({ repo: customRepo, logger });

// ─────────────────────────────────────────────────────────────────
// Register Healthcare Providers
// ─────────────────────────────────────────────────────────────────

// ProviderProfile: id, name, specialties[], sanctionStatus
// sanctionStatus: 'clear' | 'review' | 'blocked'
registry.registerProvider({
  id: 'PROV-102',
  name: 'Dr. Elena Varga',
  specialties: ['Cardiology', 'Critical Care'],
  sanctionStatus: 'clear',
});

registry.registerProvider({
  id: 'PROV-103',
  name: 'Dr. Marcus Chen',
  specialties: ['Anesthesiology'],
  sanctionStatus: 'review', // Under investigation
});

// ─────────────────────────────────────────────────────────────────
// Issue Credentials
// ─────────────────────────────────────────────────────────────────

// ClinicalCredential: id, providerId, type, jurisdictions[], validUntil
registry.issueCredential({
  id: 'LIC-EU-7781',
  providerId: 'PROV-102',
  type: 'medical-license',
  jurisdictions: ['NL', 'BE', 'DE'], // Multi-jurisdiction
  validUntil: '2027-01-15',
});

registry.issueCredential({
  id: 'BLS-2201',
  providerId: 'PROV-102',
  type: 'bls',
  jurisdictions: ['NL'],
  validUntil: '2026-03-22', // Expiring soon!
});

registry.issueCredential({
  id: 'ACLS-4401',
  providerId: 'PROV-102',
  type: 'acls',
  jurisdictions: ['NL', 'BE'],
  validUntil: '2026-12-31',
});

// ─────────────────────────────────────────────────────────────────
// Evaluate Assignment Clearance
// ─────────────────────────────────────────────────────────────────

// StaffingAssignment: providerId, facility, jurisdiction,
//   requiredCredentials[], procedure, scheduledAt
const decision = registry.evaluateAssignment({
  providerId: 'PROV-102',
  facility: 'Utrecht Heart Centre',
  jurisdiction: 'NL',
  requiredCredentials: ['medical-license', 'bls', 'sedation-privilege'],
  procedure: 'Catheterization Lab Weekend Shift',
  scheduledAt: '2026-03-25T08:00:00Z',
});

// ClearanceDecision response:
// decision.approved: false
// decision.missingCredentials: ['sedation-privilege']
// decision.expiringSoon: ['bls (X days remaining)'] // Within 30 days
// decision.reasons: [
//   'Missing sedation-privilege credential for jurisdiction NL.'
// ]

// ─────────────────────────────────────────────────────────────────
// Provider Under Sanction Review
// ─────────────────────────────────────────────────────────────────

registry.issueCredential({
  id: 'LIC-ANES-001',
  providerId: 'PROV-103',
  type: 'anesthesiology-license',
  jurisdictions: ['NL'],
  validUntil: '2027-06-01',
});

const blockedDecision = registry.evaluateAssignment({
  providerId: 'PROV-103',
  facility: 'Amsterdam Medical Center',
  jurisdiction: 'NL',
  requiredCredentials: ['anesthesiology-license'],
  procedure: 'General Anesthesia - Hip Replacement',
  scheduledAt: '2026-04-01T07:00:00Z',
});

// blockedDecision.approved: false
// blockedDecision.reasons: ['Provider sanction status is review.']

// ─────────────────────────────────────────────────────────────────
// Direct ClearanceEvaluator (low-level API)
// ─────────────────────────────────────────────────────────────────

const evaluator = new ClearanceEvaluator(customRepo, logger);
const directDecision = evaluator.evaluate({
  providerId: 'PROV-102',
  facility: 'Brussels Cardiac Center',
  jurisdiction: 'BE', // Different jurisdiction
  requiredCredentials: ['medical-license', 'acls'],
  procedure: 'Emergency Cardiac Care',
  scheduledAt: '2026-05-10T14:00:00Z',
});`,
    diagram: `flowchart TB
    subgraph Providers["Healthcare Providers"]
        P1[PROV-102<br/>Dr. Elena Varga<br/>Cardiology, Critical Care<br/>Status: CLEAR ✓]
        P2[PROV-103<br/>Dr. Marcus Chen<br/>Anesthesiology<br/>Status: REVIEW ⚠️]
    end

    subgraph Credentials["Issued Credentials"]
        C1[LIC-EU-7781<br/>Medical License<br/>NL, BE, DE]
        C2[BLS-2201<br/>BLS Certification<br/>⚠️ Expiring Soon]
        C3[ACLS-4401<br/>ACLS Certification<br/>NL, BE]
    end

    subgraph Assignment["Staffing Assignment"]
        direction TB
        REQ[Required:<br/>• medical-license<br/>• bls<br/>• sedation-privilege]
        EVAL[evaluateAssignment]
        REQ --> EVAL
    end

    subgraph Decision["Clearance Decision"]
        direction TB
        D1[PROV-102 Decision<br/>❌ NOT APPROVED]
        MISSING[Missing:<br/>sedation-privilege]
        EXPIRING[Expiring Soon:<br/>BLS X days]
        D2[PROV-103 Decision<br/>❌ BLOCKED]
        REASON[Reason:<br/>Sanction status: review]
    end

    P1 --> C1 & C2 & C3
    Providers --> Assignment
    Credentials --> Assignment
    Assignment --> Decision

    style Providers fill:#1a1a2e,stroke:#00d4ff
    style Credentials fill:#1a1a2e,stroke:#98c379
    style Assignment fill:#1a1a2e,stroke:#e5c07b
    style Decision fill:#1a1a2e,stroke:#e06c75`,
  },
  {
    id: "p2mr-output",
    label: "P2MR Output",
    icon: GitMerge,
    description: "BIP-360 quantum-safe Merkle root outputs",
    filename: "quantum-safe-merkle-root-payment.ts",
    code: `import {
  MerkleTree,
  createP2MROutput,
  createSingleSigLeaf,
  createTimelockLeaf,
  createMultisigLeaf,
  buildSpendProof,
  verifySpendProofStructure,
  interpretScript,
  hashPublicKey,
  P2MROutputStore,
} from '@psavelis/enterprise-blockchain/p2mr';
import { MlDsaSigner } from '@psavelis/enterprise-blockchain/mpc';

// ─────────────────────────────────────────────────────────────────
// P2MR: Pay-to-Merkle-Root (BIP-360 inspired)
// Eliminates "harvest now, decrypt later" quantum threat
// Only Merkle root on-chain — NO public keys until spend time
// ─────────────────────────────────────────────────────────────────

const dsaSigner = new MlDsaSigner();
const outputStore = new P2MROutputStore();

// ─────────────────────────────────────────────────────────────────
// Phase 1: Key Ceremony
// ─────────────────────────────────────────────────────────────────

// Generate ML-DSA-65 key pairs (NIST FIPS 204)
const primaryKeys = dsaSigner.generateKeyPair('ml-dsa-65');
const backupKeys = dsaSigner.generateKeyPair('ml-dsa-65');

// Hash public keys (only hashes go into script leaves)
const primaryKeyHash = hashPublicKey(primaryKeys.publicKey);
const backupKeyHash = hashPublicKey(backupKeys.publicKey);
// primaryKeyHash: 64 hex chars (SHA-256 of 1,952-byte public key)

// Recovery committee (2-of-3 multisig)
const committeeKeys = [
  dsaSigner.generateKeyPair('ml-dsa-65'),
  dsaSigner.generateKeyPair('ml-dsa-65'),
  dsaSigner.generateKeyPair('ml-dsa-65'),
];
const committeeHashes = committeeKeys.map(k => hashPublicKey(k.publicKey));

// ─────────────────────────────────────────────────────────────────
// Phase 2: Create P2MR Output (only Merkle root on-chain)
// ─────────────────────────────────────────────────────────────────

// ScriptLeaf types:
// - ml-dsa-65-sig: Single ML-DSA-65 signature
// - timelock: Time-locked signature (available after locktime)
// - multisig-ml-dsa: k-of-n threshold signatures
// - hsm-attested-sig: HSM-backed signature with attestation

const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

const primaryLeaf = createSingleSigLeaf(primaryKeyHash);
const backupLeaf = createTimelockLeaf(backupKeyHash, Date.now() + ONE_YEAR_MS);
const recoveryLeaf = createMultisigLeaf(committeeHashes, 2); // 2-of-3

// Create output with multiple spending paths
const { output, tree } = createP2MROutput({
  leaves: [primaryLeaf, backupLeaf, recoveryLeaf],
  value: 50_000_000n,
});

// output.merkleRoot: ONLY this 32-byte hash is stored on-chain
// output.outputId: UUID for this output
// tree: MerkleTree instance (keep off-chain for spending)

outputStore.add(output);

// ─────────────────────────────────────────────────────────────────
// Phase 3: Spend via Primary Path
// ─────────────────────────────────────────────────────────────────

const spendMessage = new TextEncoder().encode(
  'P2MR_SPEND:' + output.outputId + ':recipient:' + Date.now()
);

// Sign with ML-DSA-65 (3,309-byte signature)
const sigResult = dsaSigner.sign(
  spendMessage,
  primaryKeys.secretKey,
  'ml-dsa-65'
);

// Build spend proof (reveals leaf + Merkle path)
const spendProof = buildSpendProof({
  outputId: output.outputId,
  tree,
  leafIndex: 0, // Primary path
  witness: {
    publicKeys: [primaryKeys.publicKey], // Revealed NOW (at spend time)
    signatures: [sigResult.signature],
  },
});
// spendProof.merkleProof: O(log n) sibling hashes

// ─────────────────────────────────────────────────────────────────
// Phase 4: Verification
// ─────────────────────────────────────────────────────────────────

// Verify Merkle proof (leaf hashes to committed root)
const structureOk = verifySpendProofStructure(spendProof, output);
// structureOk.valid: true
// structureOk.auditTrail: verification steps

// Verify ML-DSA-65 signature (script interpretation)
const scriptOk = interpretScript({
  leaf: spendProof.revealedLeaf,
  witness: spendProof.witness,
  message: spendMessage,
});
// scriptOk.valid: true
// scriptOk.auditTrail: ['Public key hash matches', 'ML-DSA-65 signature valid']

// Mark spent (prevents double-spend)
outputStore.markSpent(output.outputId);
// Throws if already spent`,
    diagram: `flowchart TB
    subgraph KeyGen["Phase 1: Key Ceremony"]
        direction TB
        DSA[MlDsaSigner]
        PK[Primary Keys<br/>ML-DSA-65]
        BK[Backup Keys<br/>ML-DSA-65]
        CK[Committee Keys<br/>2-of-3 Multisig]
        DSA --> PK & BK & CK
        HASH[hashPublicKey<br/>SHA-256 → 64 hex]
        PK & BK & CK --> HASH
    end

    subgraph Leaves["Script Leaves"]
        direction TB
        L1[Primary Leaf<br/>ml-dsa-65-sig]
        L2[Backup Leaf<br/>timelock +1 year]
        L3[Recovery Leaf<br/>2-of-3 multisig]
    end

    subgraph Output["Phase 2: P2MR Output"]
        direction TB
        TREE[MerkleTree]
        ROOT[Merkle Root<br/>32 bytes ON-CHAIN]
        STORE[(OutputStore<br/>Off-chain tree)]
        L1 & L2 & L3 --> TREE
        TREE --> ROOT
        TREE --> STORE
    end

    subgraph Spend["Phase 3: Spend"]
        direction TB
        MSG[Spend Message<br/>P2MR_SPEND:outputId:...]
        SIG[ML-DSA-65 Signature<br/>3,309 bytes]
        PROOF[buildSpendProof<br/>Merkle path + witness]
        MSG --> SIG --> PROOF
    end

    subgraph Verify["Phase 4: Verification"]
        direction TB
        V1[verifySpendProofStructure<br/>Leaf hashes to root]
        V2[interpretScript<br/>Signature validation]
        MARK[markSpent<br/>Prevent double-spend]
        V1 --> V2 --> MARK
    end

    KeyGen --> Leaves
    Leaves --> Output
    Output --> Spend
    Spend --> Verify

    style KeyGen fill:#1a1a2e,stroke:#c678dd
    style Leaves fill:#1a1a2e,stroke:#98c379
    style Output fill:#1a1a2e,stroke:#00d4ff
    style Spend fill:#1a1a2e,stroke:#e5c07b
    style Verify fill:#1a1a2e,stroke:#61afef`,
  },
];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightSyntax(code: string): string {
  // First escape HTML to prevent XSS and ensure consistent rendering
  const escaped = escapeHtml(code);

  // One Dark Pro theme-inspired colors (using inline styles for runtime rendering)
  const colors = {
    comment: '#5c6370',      // Gray for comments
    string: '#98c379',       // Green for strings
    keyword: '#c678dd',      // Purple for keywords
    control: '#c678dd',      // Purple for control flow
    type: '#e5c07b',         // Yellow for types/classes
    function: '#61afef',     // Blue for functions
    number: '#d19a66',       // Orange for numbers
    operator: '#56b6c2',     // Cyan for operators
    property: '#e06c75',     // Red/pink for properties
    variable: '#abb2bf',     // Light gray for variables
    constant: '#d19a66',     // Orange for constants
    import: '#c678dd',       // Purple for import/from
    punctuation: '#abb2bf',  // Light gray for punctuation
  };

  // Token-based highlighting using inline styles (Tailwind can't process dynamic classes)
  const tokens: { pattern: RegExp; style: string }[] = [
    // Comments (must be first to capture whole line comments)
    { pattern: /(\/\/[^\n]*)/g, style: `color:${colors.comment};font-style:italic` },

    // Strings (single quotes, double quotes, template literals)
    { pattern: /(&apos;[^&]*(?:&apos;)?|'[^']*')/g, style: `color:${colors.string}` },
    { pattern: /(&quot;[^&]*(?:&quot;)?|"[^"]*")/g, style: `color:${colors.string}` },
    { pattern: /(`[^`]*`)/g, style: `color:${colors.string}` },

    // Import/Export keywords
    { pattern: /\b(import|export|from|as|type)\b/g, style: `color:${colors.import}` },

    // Control flow keywords
    { pattern: /\b(if|else|for|while|do|switch|case|break|continue|return|throw|try|catch|finally|await|async|yield)\b/g, style: `color:${colors.control}` },

    // Declaration keywords
    { pattern: /\b(const|let|var|function|class|interface|enum|namespace|module|declare)\b/g, style: `color:${colors.keyword}` },

    // Operators and special keywords
    { pattern: /\b(new|typeof|instanceof|in|of|delete|void)\b/g, style: `color:${colors.keyword}` },

    // Boolean/null values
    { pattern: /\b(true|false|null|undefined|NaN|Infinity)\b/g, style: `color:${colors.constant}` },

    // Library classes (enterprise-blockchain)
    { pattern: /\b(HybridKem|MlDsaSigner|KyberKem|MPCEngine|InMemoryResourceQuotaManager|HsmClient|AsymmetricKeyService|SymmetricKeyService|EnvelopeEncryptionService|InMemoryKeyStore|InMemoryAuditLog|FileAuditLog|SyslogAuditLog|AuditLogFactory|LedgerService|AggregatorService|SettlementService|MockSolanaAdapter|MockBitcoinAdapter|FiatMockAdapter|TraceabilityLedger|InMemoryTraceabilityStore|RecallAssessor|CredentialRegistry|InMemoryCredentialRepository|ClearanceEvaluator|ConsoleLogger|MerkleTree|P2MROutputStore)\b/g, style: `color:${colors.type}` },

    // Built-in types and globals
    { pattern: /\b(Buffer|JSON|TextEncoder|Date|Math|Object|Array|String|Number|Boolean|Error|Promise|Map|Set|Symbol|BigInt|Uint8Array|ArrayBuffer|DataView)\b/g, style: `color:${colors.type}` },

    // Crypto module functions
    { pattern: /\b(createHash|createCipheriv|createDecipheriv|randomBytes|hkdfSync|createHmac|pbkdf2Sync|scryptSync)\b/g, style: `color:${colors.function}` },

    // Common method names
    { pattern: /\.(generateKeyPairs?|encapsulate|decapsulate|sign|verify|encrypt|decrypt|initialize|registerParty|splitSecret|submitShare|compute|verifyIntegrity|releaseComputation|getResourceUsage|generateSymmetricKey|wrapKey|unwrapKey|encryptWithEnvelope|decryptWithEnvelope|getAuditLog|exportPublicKey|registerLot|dispatchShipment|recordTelemetry|assessRecall|registerProvider|issueCredential|evaluateAssignment|add|markSpent|encode|decode|update|final|digest|toString|concat|from|stringify|parse|now|map|filter|reduce|forEach|push|pop|slice|join)\b/g, style: `color:${colors.function}` },

    // P2MR functions
    { pattern: /\b(createP2MROutput|createSingleSigLeaf|createTimelockLeaf|createMultisigLeaf|createHsmAttestedLeaf|buildSpendProof|verifySpendProofStructure|interpretScript|hashPublicKey)\b/g, style: `color:${colors.function}` },

    // Context creation functions
    { pattern: /\b(createDefaultContext|createProductionContext|createTestContext)\b/g, style: `color:${colors.function}` },

    // UPPERCASE_CONSTANTS
    { pattern: /\b([A-Z][A-Z0-9_]{2,})\b/g, style: `color:${colors.constant}` },

    // Property access (after dot)
    { pattern: /\.([a-z][a-zA-Z0-9]*)\b(?!\s*\()/g, style: `color:${colors.property}` },

    // Numbers (including bigints and scientific notation)
    { pattern: /\b(\d+(?:_\d+)*(?:\.\d+)?(?:e[+-]?\d+)?n?)\b/gi, style: `color:${colors.number}` },

    // Type annotations (after colon)
    { pattern: /:\s*([A-Z][a-zA-Z0-9]*(?:<[^>]+>)?)/g, style: `color:${colors.type}` },
  ];

  let result = escaped;

  // Apply each token pattern, using placeholders to avoid re-matching
  const placeholders: string[] = [];

  for (const { pattern, style } of tokens) {
    result = result.replace(pattern, (match, group1) => {
      // For property access patterns, only highlight the property name
      if (pattern.source.startsWith('\\.')) {
        const placeholder = `__PLACEHOLDER_${placeholders.length}__`;
        placeholders.push(`.<span style="${style}">${group1}</span>`);
        return placeholder;
      }
      // For type annotations, preserve the colon
      if (pattern.source.startsWith(':')) {
        const placeholder = `__PLACEHOLDER_${placeholders.length}__`;
        placeholders.push(`: <span style="${style}">${group1}</span>`);
        return placeholder;
      }
      const placeholder = `__PLACEHOLDER_${placeholders.length}__`;
      placeholders.push(`<span style="${style}">${match}</span>`);
      return placeholder;
    });
  }

  // Restore placeholders
  for (let i = 0; i < placeholders.length; i++) {
    result = result.replace(`__PLACEHOLDER_${i}__`, placeholders[i]!);
  }

  return result;
}

export default function CodeExamples() {
  const [activeTab, setActiveTab] = useState("hybrid-kem");
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"code" | "diagram">("code");

  const activeExample = codeExamples.find((e) => e.id === activeTab)!;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeExample.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--background)]" />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--background-secondary)] border border-[var(--border)] text-sm text-[var(--foreground-secondary)] mb-4">
            Code Examples
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
            Real API Usage
          </h2>
          <p className="text-lg text-[var(--foreground-secondary)] max-w-2xl mx-auto">
            Production-ready patterns from the library&apos;s example suite
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {codeExamples.map((example) => (
            <button
              key={example.id}
              onClick={() => setActiveTab(example.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-200 ${
                activeTab === example.id
                  ? "bg-[var(--accent-primary)]/10 border-[var(--accent-primary)]/30 text-[var(--accent-primary)]"
                  : "bg-[var(--background-secondary)] border-[var(--border)] text-[var(--foreground-secondary)] hover:border-[var(--border-hover)]"
              }`}
            >
              <example.icon size={16} />
              <span className="text-sm font-medium">{example.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Code Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <div className="rounded-2xl bg-[var(--background-secondary)] border border-[var(--border)] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-sm text-[var(--foreground-tertiary)] font-mono">
                  {viewMode === "code" ? activeExample.filename : `${activeExample.id}-diagram`}
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Code/Diagram Toggle */}
                <div className="flex rounded-lg bg-[var(--background-tertiary)] border border-[var(--border)] p-0.5">
                  <button
                    onClick={() => setViewMode("code")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                      viewMode === "code"
                        ? "bg-[var(--accent-primary)]/20 text-[var(--accent-primary)]"
                        : "text-[var(--foreground-tertiary)] hover:text-[var(--foreground-secondary)]"
                    }`}
                  >
                    <Code size={14} />
                    <span className="hidden sm:inline">Code</span>
                  </button>
                  <button
                    onClick={() => setViewMode("diagram")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                      viewMode === "diagram"
                        ? "bg-[var(--accent-primary)]/20 text-[var(--accent-primary)]"
                        : "text-[var(--foreground-tertiary)] hover:text-[var(--foreground-secondary)]"
                    }`}
                  >
                    <GitBranch size={14} />
                    <span className="hidden sm:inline">Diagram</span>
                  </button>
                </div>
                <span className="text-xs text-[var(--foreground-tertiary)] hidden md:block">
                  {activeExample.description}
                </span>
                {viewMode === "code" && (
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--background-tertiary)] border border-[var(--border)] hover:border-[var(--border-hover)] text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-all duration-200"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-green-400" />
                        <span className="text-xs">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span className="text-xs">Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Code/Diagram Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${viewMode}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className={viewMode === "code" ? "p-6 overflow-x-auto" : "overflow-x-auto"}
              >
                {viewMode === "code" ? (
                  <pre className="text-sm leading-relaxed">
                    <code>
                      {activeExample.code.split("\n").map((line, i) => (
                        <div key={i} className="flex">
                          <span className="w-8 flex-shrink-0 text-[var(--foreground-tertiary)] select-none text-right pr-4 opacity-50">
                            {i + 1}
                          </span>
                          <span
                            className="flex-1"
                            dangerouslySetInnerHTML={{
                              __html: highlightSyntax(line),
                            }}
                          />
                        </div>
                      ))}
                    </code>
                  </pre>
                ) : (
                  <MermaidDiagram chart={activeExample.diagram} id={activeExample.id} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Example description on mobile */}
          <p className="text-center text-sm text-[var(--foreground-tertiary)] mt-4 sm:hidden">
            {activeExample.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
