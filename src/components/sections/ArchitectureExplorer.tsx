"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Shield,
  Key,
  FileCheck,
  Package,
  Wallet,
  Database,
  Globe,
  ArrowRight,
  Zap,
  Lock,
  Binary,
  Cpu,
  Network,
  ChevronRight,
  X,
  GitMerge,
} from "lucide-react";

// Module definitions with real library data
const modules = {
  domain: [
    {
      id: "traceability",
      name: "Traceability",
      icon: Package,
      color: "#22c55e",
      description: "Supply chain tracking with recall assessment",
      exports: ["TraceabilityLedger", "RecallAssessor", "InMemoryTraceabilityStore"],
      entities: ["ProductLot", "Shipment", "TelemetryReading", "RecallRule"],
    },
    {
      id: "credentialing",
      name: "Credentialing",
      icon: FileCheck,
      color: "#3b82f6",
      description: "Credential verification and clearance evaluation",
      exports: ["CredentialRegistry", "ClearanceEvaluator", "InMemoryCredentialRepository"],
      entities: ["ProviderProfile", "ClinicalCredential", "StaffingAssignment"],
    },
    {
      id: "privacy",
      name: "Privacy",
      icon: Shield,
      color: "#8b5cf6",
      description: "Selective disclosure and audience projection",
      exports: ["PrivacyEngine", "AudienceProjector", "DisclosurePolicy"],
      entities: ["PrivateOrder", "AudienceProjection", "AuditProof"],
    },
    {
      id: "aid-settlement",
      name: "Aid Settlement",
      icon: Wallet,
      color: "#f59e0b",
      description: "Voucher reconciliation for humanitarian aid",
      exports: ["VoucherLedger", "ReconciliationEngine", "ExceptionReporter"],
      entities: ["Voucher", "Redemption", "SettlementBatch"],
    },
  ],
  crypto: [
    {
      id: "mpc",
      name: "MPC Engine",
      icon: Key,
      color: "#ec4899",
      description: "Shamir secret sharing with commitment verification",
      exports: ["MPCEngine", "InMemoryResourceQuotaManager"],
      features: ["Additive sharing", "Threshold computation", "Replay prevention"],
    },
    {
      id: "hsm",
      name: "HSM Client",
      icon: Lock,
      color: "#14b8a6",
      description: "Hardware security module patterns",
      exports: ["HsmClient", "EnvelopeEncryptionService", "AuditLogFactory"],
      features: ["DEK/KEK pattern", "Key ceremony", "Audit logging"],
    },
    {
      id: "pqc",
      name: "Post-Quantum",
      icon: Binary,
      color: "#06b6d4",
      description: "NIST FIPS 203/204 post-quantum cryptography",
      exports: ["HybridKem", "MlDsaSigner", "KyberKem"],
      features: ["ML-KEM-768", "ML-DSA-65", "X25519 hybrid"],
    },
    {
      id: "p2mr",
      name: "P2MR",
      icon: GitMerge,
      color: "#a855f7",
      description: "BIP-360 Pay-to-Merkle-Root quantum-safe outputs",
      exports: ["MerkleTree", "createP2MROutput", "buildSpendProof", "P2MROutputStore"],
      features: ["Merkle root commitment", "Multiple spend paths", "No keys on-chain"],
    },
  ],
  settlement: [
    {
      id: "stark",
      name: "STARK Proofs",
      icon: Layers,
      color: "#f97316",
      description: "3-tier recursive proof aggregation",
      exports: ["LedgerService", "AggregatorService", "SettlementService"],
      tiers: ["Base proofs", "Tier-1 (128)", "Tier-2 (8,192)"],
    },
  ],
  protocols: [
    {
      id: "fabric",
      name: "Fabric",
      icon: Network,
      color: "#64748b",
      description: "Hyperledger Fabric chaincode adapters",
    },
    {
      id: "besu",
      name: "Besu",
      icon: Cpu,
      color: "#64748b",
      description: "EVM/Besu contract call generation",
    },
    {
      id: "corda",
      name: "Corda",
      icon: Database,
      color: "#64748b",
      description: "R3 Corda flow/state payloads",
    },
  ],
  rails: [
    { id: "solana", name: "Solana", color: "#9945FF" },
    { id: "bitcoin", name: "Bitcoin", color: "#F7931A" },
    { id: "fiat", name: "Fiat (ISO 20022)", color: "#22c55e" },
  ],
};

// Animated connection line
function AnimatedPath({
  from,
  to,
  color = "rgba(0,212,255,0.3)",
  delay = 0,
  duration = 2,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color?: string;
  delay?: number;
  duration?: number;
}) {
  const pathLength = Math.sqrt(
    Math.pow(to.x - from.x, 2) + Math.pow(to.y - from.y, 2)
  );

  return (
    <motion.line
      x1={from.x}
      y1={from.y}
      x2={to.x}
      y2={to.y}
      stroke={color}
      strokeWidth="2"
      strokeDasharray={pathLength}
      initial={{ strokeDashoffset: pathLength }}
      animate={{ strokeDashoffset: 0 }}
      transition={{ duration, delay, ease: "easeInOut" }}
    />
  );
}

// Data packet animation along path
function DataPacket({
  from,
  to,
  color,
  delay,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  delay: number;
}) {
  return (
    <motion.circle
      r="4"
      fill={color}
      initial={{ cx: from.x, cy: from.y, opacity: 0 }}
      animate={{
        cx: [from.x, to.x],
        cy: [from.y, to.y],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 1.5,
        delay,
        repeat: Infinity,
        repeatDelay: 3,
        ease: "easeInOut",
      }}
    >
      <animate
        attributeName="r"
        values="3;5;3"
        dur="0.5s"
        repeatCount="indefinite"
      />
    </motion.circle>
  );
}

// Base module type for card display
type BaseModule = {
  id: string;
  name: string;
  icon: typeof Package;
  color: string;
  description: string;
};

// Module card component
function ModuleCard({
  module,
  isSelected,
  onClick,
  size = "normal",
}: {
  module: BaseModule;
  isSelected: boolean;
  onClick: () => void;
  size?: "normal" | "small";
}) {
  const Icon = module.icon;
  const isSmall = size === "small";

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative group text-left transition-all duration-300 ${
        isSmall ? "p-3" : "p-4"
      } rounded-xl border ${
        isSelected
          ? "bg-[var(--background)] border-[var(--border-accent)] shadow-lg"
          : "bg-[var(--background-secondary)] border-[var(--border)] hover:border-[var(--border-hover)]"
      }`}
      style={{
        boxShadow: isSelected ? `0 0 20px ${module.color}20` : undefined,
      }}
    >
      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at center, ${module.color}10, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex items-start gap-3">
        <div
          className={`${isSmall ? "p-2" : "p-2.5"} rounded-lg`}
          style={{ backgroundColor: `${module.color}15` }}
        >
          <Icon
            size={isSmall ? 16 : 20}
            style={{ color: module.color }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`font-semibold text-[var(--foreground)] ${isSmall ? "text-sm" : ""}`}>
            {module.name}
          </h4>
          {!isSmall && (
            <p className="text-xs text-[var(--foreground-tertiary)] mt-1 line-clamp-2">
              {module.description}
            </p>
          )}
        </div>
        <ChevronRight
          size={16}
          className={`text-[var(--foreground-tertiary)] transition-transform ${
            isSelected ? "rotate-90" : ""
          }`}
        />
      </div>
    </motion.button>
  );
}

// Module types
type DomainModule = typeof modules.domain[0];
type CryptoModule = typeof modules.crypto[0];
type SettlementModule = typeof modules.settlement[0];
type AnyModule = DomainModule | CryptoModule | SettlementModule;

// Type guards
function hasTiers(mod: AnyModule): mod is SettlementModule {
  return "tiers" in mod;
}

function hasEntities(mod: AnyModule): mod is DomainModule {
  return "entities" in mod;
}

function hasFeatures(mod: AnyModule): mod is CryptoModule {
  return "features" in mod;
}

// Detail panel for selected module
function ModuleDetailPanel({
  module,
  onClose,
}: {
  module: AnyModule | null;
  onClose: () => void;
}) {
  if (!module) return null;

  const Icon = module.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] shadow-xl"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="p-3 rounded-xl"
            style={{ backgroundColor: `${module.color}15` }}
          >
            <Icon size={24} style={{ color: module.color }} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[var(--foreground)]">
              {module.name}
            </h3>
            <p className="text-sm text-[var(--foreground-secondary)]">
              {module.description}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-[var(--background-secondary)] transition-colors"
        >
          <X size={18} className="text-[var(--foreground-tertiary)]" />
        </button>
      </div>

      {/* Exports */}
      {"exports" in module && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider mb-2">
            Exports
          </h4>
          <div className="flex flex-wrap gap-2">
            {module.exports.map((exp) => (
              <span
                key={exp}
                className="px-2.5 py-1 rounded-md bg-[var(--background-secondary)] border border-[var(--border)] text-xs font-mono text-[var(--foreground-secondary)]"
              >
                {exp}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Entities or Features */}
      {hasEntities(module) && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider mb-2">
            Domain Entities
          </h4>
          <div className="flex flex-wrap gap-2">
            {module.entities.map((entity) => (
              <span
                key={entity}
                className="px-2.5 py-1 rounded-md text-xs font-mono"
                style={{
                  backgroundColor: `${module.color}10`,
                  color: module.color,
                }}
              >
                {entity}
              </span>
            ))}
          </div>
        </div>
      )}

      {hasFeatures(module) && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider mb-2">
            Features
          </h4>
          <ul className="space-y-1.5">
            {module.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)]"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: module.color }}
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasTiers(module) && (
        <div>
          <h4 className="text-xs font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider mb-2">
            Proof Tiers
          </h4>
          <div className="flex items-center gap-2">
            {module.tiers.map((tier, i) => (
              <div key={tier} className="flex items-center gap-2">
                <span
                  className="px-2.5 py-1 rounded-md text-xs font-mono"
                  style={{
                    backgroundColor: `${module.color}${15 + i * 10}`,
                    color: module.color,
                  }}
                >
                  {tier}
                </span>
                {i < module.tiers.length - 1 && (
                  <ArrowRight size={14} className="text-[var(--foreground-tertiary)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

// Settlement flow visualization
function SettlementFlow() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { label: "Transaction", desc: "ML-DSA-65 signed", icon: FileCheck },
    { label: "Base Proof", desc: "STARK generated", icon: Zap },
    { label: "Tier-1 Batch", desc: "128 aggregated", icon: Layers },
    { label: "Block Proof", desc: "8,192 finalized", icon: Shield },
    { label: "Settlement", desc: "Multi-rail", icon: Globe },
  ];

  return (
    <div className="relative">
      {/* Progress bar */}
      <div className="absolute top-6 left-0 right-0 h-0.5 bg-[var(--border)]">
        <motion.div
          className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
          initial={{ width: "0%" }}
          animate={{ width: `${(activeStep / 4) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Steps */}
      <div className="flex justify-between relative">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === activeStep;
          const isPast = index < activeStep;

          return (
            <div
              key={step.label}
              className="flex flex-col items-center"
              style={{ width: "18%" }}
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  backgroundColor: isActive || isPast
                    ? "var(--accent-primary)"
                    : "var(--background-secondary)",
                }}
                className={`relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-colors ${
                  isActive || isPast
                    ? "border-[var(--accent-primary)]"
                    : "border-[var(--border)]"
                }`}
              >
                <Icon
                  size={20}
                  className={
                    isActive || isPast
                      ? "text-[var(--background)]"
                      : "text-[var(--foreground-tertiary)]"
                  }
                />
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-[var(--accent-primary)]"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </motion.div>
              <div className="mt-3 text-center">
                <p
                  className={`text-sm font-medium ${
                    isActive
                      ? "text-[var(--foreground)]"
                      : "text-[var(--foreground-secondary)]"
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-xs text-[var(--foreground-tertiary)] mt-0.5">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Settlement Rails */}
      <AnimatePresence>
        {activeStep === 4 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-8 flex justify-center gap-4"
          >
            {modules.rails.map((rail, i) => (
              <motion.div
                key={rail.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="px-4 py-2 rounded-lg border"
                style={{
                  backgroundColor: `${rail.color}10`,
                  borderColor: `${rail.color}30`,
                }}
              >
                <span
                  className="text-sm font-medium"
                  style={{ color: rail.color }}
                >
                  {rail.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Hexagonal architecture visualization
function HexagonalDiagram({ onModuleClick }: { onModuleClick: (id: string) => void }) {
  const svgRef = useRef<SVGSVGElement>(null);

  // Pre-calculated positions for hexagonal layout
  const centerX = 300;
  const centerY = 200;
  const innerRadius = 60;
  const outerRadius = 140;
  const adapterRadius = 190;

  // Domain modules at center ring
  const domainPositions = modules.domain.map((_, i) => {
    const angle = (i * Math.PI * 2) / modules.domain.length - Math.PI / 2;
    return {
      x: centerX + Math.cos(angle) * innerRadius,
      y: centerY + Math.sin(angle) * innerRadius,
    };
  });

  // Crypto modules at middle ring
  const cryptoPositions = modules.crypto.map((_, i) => {
    const angle = (i * Math.PI * 2) / modules.crypto.length - Math.PI / 2 + Math.PI / 6;
    return {
      x: centerX + Math.cos(angle) * outerRadius,
      y: centerY + Math.sin(angle) * outerRadius,
    };
  });

  // Protocol adapters at outer ring
  const protocolPositions = modules.protocols.map((_, i) => {
    const angle = (i * Math.PI * 2) / modules.protocols.length - Math.PI / 2;
    return {
      x: centerX + Math.cos(angle) * adapterRadius,
      y: centerY + Math.sin(angle) * adapterRadius,
    };
  });

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 600 400"
      className="w-full h-full"
      style={{ maxHeight: "400px" }}
    >
      {/* Background grid */}
      <defs>
        <pattern id="arch-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path
            d="M 30 0 L 0 0 0 30"
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="1"
          />
        </pattern>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#arch-grid)" />

      {/* Center hexagon - Core */}
      <polygon
        points={`${centerX},${centerY - 30} ${centerX + 26},${centerY - 15} ${centerX + 26},${centerY + 15} ${centerX},${centerY + 30} ${centerX - 26},${centerY + 15} ${centerX - 26},${centerY - 15}`}
        fill="rgba(0,212,255,0.1)"
        stroke="rgba(0,212,255,0.4)"
        strokeWidth="2"
      />
      <text
        x={centerX}
        y={centerY + 4}
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize="10"
        fontFamily="Inter, sans-serif"
      >
        Core
      </text>

      {/* Connection lines from center to domain */}
      {domainPositions.map((pos, i) => (
        <AnimatedPath
          key={`center-domain-${i}`}
          from={{ x: centerX, y: centerY }}
          to={pos}
          color={`${modules.domain[i].color}40`}
          delay={i * 0.1}
          duration={1}
        />
      ))}

      {/* Connection lines from domain to crypto */}
      {cryptoPositions.map((pos, i) => {
        const nearestDomain = domainPositions.reduce((nearest, d, idx) => {
          const dist = Math.sqrt(Math.pow(d.x - pos.x, 2) + Math.pow(d.y - pos.y, 2));
          return dist < nearest.dist ? { pos: d, idx, dist } : nearest;
        }, { pos: domainPositions[0], idx: 0, dist: Infinity });

        return (
          <AnimatedPath
            key={`domain-crypto-${i}`}
            from={nearestDomain.pos}
            to={pos}
            color={`${modules.crypto[i].color}30`}
            delay={0.5 + i * 0.1}
            duration={1}
          />
        );
      })}

      {/* Connection lines to protocol adapters */}
      {protocolPositions.map((pos, i) => {
        const nearestCrypto = cryptoPositions[i % cryptoPositions.length];
        return (
          <g key={`crypto-protocol-${i}`}>
            <AnimatedPath
              from={nearestCrypto}
              to={pos}
              color="rgba(100,116,139,0.2)"
              delay={1 + i * 0.1}
              duration={1}
            />
            <DataPacket
              from={nearestCrypto}
              to={pos}
              color="#64748b"
              delay={2 + i * 0.5}
            />
          </g>
        );
      })}

      {/* Domain module nodes */}
      {modules.domain.map((mod, i) => {
        const pos = domainPositions[i];
        return (
          <g
            key={mod.id}
            onClick={() => onModuleClick(mod.id)}
            style={{ cursor: "pointer" }}
          >
            <motion.circle
              cx={pos.x}
              cy={pos.y}
              r="28"
              fill="var(--background)"
              stroke={mod.color}
              strokeWidth="2"
              whileHover={{ scale: 1.1 }}
              filter="url(#glow)"
            />
            <circle
              cx={pos.x}
              cy={pos.y}
              r="28"
              fill={`${mod.color}15`}
            />
            <text
              x={pos.x}
              y={pos.y + 3}
              textAnchor="middle"
              fill={mod.color}
              fontSize="8"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {mod.name.slice(0, 8)}
            </text>
          </g>
        );
      })}

      {/* Crypto module nodes */}
      {modules.crypto.map((mod, i) => {
        const pos = cryptoPositions[i];
        return (
          <g
            key={mod.id}
            onClick={() => onModuleClick(mod.id)}
            style={{ cursor: "pointer" }}
          >
            <motion.rect
              x={pos.x - 32}
              y={pos.y - 18}
              width="64"
              height="36"
              rx="8"
              fill="var(--background)"
              stroke={mod.color}
              strokeWidth="2"
              whileHover={{ scale: 1.05 }}
            />
            <rect
              x={pos.x - 32}
              y={pos.y - 18}
              width="64"
              height="36"
              rx="8"
              fill={`${mod.color}10`}
            />
            <text
              x={pos.x}
              y={pos.y + 4}
              textAnchor="middle"
              fill={mod.color}
              fontSize="9"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {mod.name}
            </text>
          </g>
        );
      })}

      {/* Protocol adapter nodes */}
      {modules.protocols.map((mod, i) => {
        const pos = protocolPositions[i];
        return (
          <g key={mod.id}>
            <rect
              x={pos.x - 28}
              y={pos.y - 14}
              width="56"
              height="28"
              rx="4"
              fill="rgba(100,116,139,0.1)"
              stroke="rgba(100,116,139,0.3)"
              strokeWidth="1"
            />
            <text
              x={pos.x}
              y={pos.y + 4}
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="9"
              fontFamily="Inter, sans-serif"
            >
              {mod.name}
            </text>
          </g>
        );
      })}

      {/* Legend */}
      <g transform="translate(20, 340)">
        <text fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="Inter, sans-serif">
          Click modules to explore
        </text>
      </g>
    </svg>
  );
}

// Layer tabs for architecture view
type LayerTab = "overview" | "settlement" | "modules";

export default function ArchitectureExplorer() {
  const [activeTab, setActiveTab] = useState<LayerTab>("overview");
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const allModules = [...modules.domain, ...modules.crypto, ...modules.settlement];
  const selectedModuleData = allModules.find((m) => m.id === selectedModule);

  const handleModuleClick = (id: string) => {
    setSelectedModule(selectedModule === id ? null : id);
  };

  return (
    <section id="architecture" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-[var(--background-secondary)] to-[var(--background)]" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--accent-primary)] opacity-[0.02] blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--accent-secondary)] opacity-[0.02] blur-[120px] rounded-full" />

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
            Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
            Hexagonal Design
          </h2>
          <p className="text-lg text-[var(--foreground-secondary)] max-w-2xl mx-auto">
            Clean architecture with domain-driven modules, cryptographic primitives, and multi-platform adapters
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center gap-2 mb-8"
        >
          {[
            { id: "overview" as const, label: "Overview", icon: Network },
            { id: "settlement" as const, label: "Settlement Flow", icon: Layers },
            { id: "modules" as const, label: "All Modules", icon: Package },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedModule(null);
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-[var(--accent-primary)]/10 border-[var(--accent-primary)]/30 text-[var(--accent-primary)]"
                  : "bg-[var(--background-secondary)] border-[var(--border)] text-[var(--foreground-secondary)] hover:border-[var(--border-hover)]"
              }`}
            >
              <tab.icon size={16} />
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid lg:grid-cols-5 gap-6">
                {/* Left: Module List */}
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider mb-3">
                      Domain Modules
                    </h3>
                    <div className="space-y-2">
                      {modules.domain.map((mod) => (
                        <ModuleCard
                          key={mod.id}
                          module={mod}
                          isSelected={selectedModule === mod.id}
                          onClick={() => handleModuleClick(mod.id)}
                          size="small"
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider mb-3">
                      Cryptographic Modules
                    </h3>
                    <div className="space-y-2">
                      {modules.crypto.map((mod) => (
                        <ModuleCard
                          key={mod.id}
                          module={mod}
                          isSelected={selectedModule === mod.id}
                          onClick={() => handleModuleClick(mod.id)}
                          size="small"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Diagram + Detail */}
                <div className="lg:col-span-3 space-y-4">
                  <div className="p-4 rounded-2xl bg-[var(--background)] border border-[var(--border)] overflow-hidden">
                    <HexagonalDiagram onModuleClick={handleModuleClick} />
                  </div>

                  <AnimatePresence>
                    {selectedModuleData && (
                      <ModuleDetailPanel
                        module={selectedModuleData}
                        onClose={() => setSelectedModule(null)}
                      />
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "settlement" && (
            <motion.div
              key="settlement"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div className="p-8 rounded-2xl bg-[var(--background)] border border-[var(--border)]">
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">
                    STARK Settlement Pipeline
                  </h3>
                  <p className="text-sm text-[var(--foreground-secondary)]">
                    3-tier recursive proof aggregation with multi-rail settlement
                  </p>
                </div>
                <SettlementFlow />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {[
                  { label: "Txs per Block", value: "8,192" },
                  { label: "Tier-1 Batch", value: "128" },
                  { label: "Tier-2 Batch", value: "64" },
                  { label: "Settlement Rails", value: "3" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-xl bg-[var(--background-secondary)] border border-[var(--border)] text-center"
                  >
                    <p className="text-2xl font-bold text-[var(--accent-primary)]">
                      {stat.value}
                    </p>
                    <p className="text-xs text-[var(--foreground-tertiary)] mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "modules" && (
            <motion.div
              key="modules"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Domain */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider px-2">
                    Domain Layer
                  </h3>
                  {modules.domain.map((mod) => (
                    <ModuleCard
                      key={mod.id}
                      module={mod}
                      isSelected={selectedModule === mod.id}
                      onClick={() => handleModuleClick(mod.id)}
                    />
                  ))}
                </div>

                {/* Crypto */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider px-2">
                    Cryptographic Layer
                  </h3>
                  {modules.crypto.map((mod) => (
                    <ModuleCard
                      key={mod.id}
                      module={mod}
                      isSelected={selectedModule === mod.id}
                      onClick={() => handleModuleClick(mod.id)}
                    />
                  ))}
                  {modules.settlement.map((mod) => (
                    <ModuleCard
                      key={mod.id}
                      module={mod}
                      isSelected={selectedModule === mod.id}
                      onClick={() => handleModuleClick(mod.id)}
                    />
                  ))}
                </div>

                {/* Detail Panel */}
                <div className="md:col-span-2 lg:col-span-1">
                  <h3 className="text-sm font-semibold text-[var(--foreground-tertiary)] uppercase tracking-wider px-2 mb-3">
                    Module Details
                  </h3>
                  <AnimatePresence mode="wait">
                    {selectedModuleData ? (
                      <ModuleDetailPanel
                        key={selectedModule}
                        module={selectedModuleData}
                        onClose={() => setSelectedModule(null)}
                      />
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-8 rounded-2xl bg-[var(--background)] border border-[var(--border)] border-dashed text-center"
                      >
                        <Package
                          size={32}
                          className="mx-auto text-[var(--foreground-tertiary)] mb-3"
                        />
                        <p className="text-sm text-[var(--foreground-tertiary)]">
                          Select a module to view details
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Protocol Adapters Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-6 rounded-2xl bg-[var(--background-secondary)] border border-[var(--border)]"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-1">
                Protocol Adapters
              </h3>
              <p className="text-sm text-[var(--foreground-secondary)]">
                Swap infrastructure without touching domain logic
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {modules.protocols.map((protocol) => (
                <div
                  key={protocol.id}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                >
                  <protocol.icon size={16} className="text-[var(--foreground-tertiary)]" />
                  <span className="text-sm text-[var(--foreground-secondary)]">
                    {protocol.name}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]">
                <Globe size={16} className="text-[var(--foreground-tertiary)]" />
                <span className="text-sm text-[var(--foreground-secondary)]">
                  Custom Adapters
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
