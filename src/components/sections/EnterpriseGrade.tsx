"use client";

import { motion } from "framer-motion";
import {
  Hexagon,
  Atom,
  Layers3,
  KeyRound,
  Activity,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Hexagon,
    title: "Hexagonal Architecture",
    description:
      "Port/adapter patterns with Fabric, Corda, and Besu integrations. Domain logic isolated from infrastructure via TraceabilityPort, CredentialingPort, and PrivacyPort interfaces.",
  },
  {
    icon: Atom,
    title: "Post-Quantum Ready",
    description:
      "ML-KEM-768 (Kyber) and ML-DSA-65 (Dilithium) per NIST FIPS 203/204. HybridKem combines X25519 + Kyber for break-both security during the PQ transition.",
  },
  {
    icon: Layers3,
    title: "Recursive STARK Proofs",
    description:
      "3-tier aggregation: base proofs → Tier-1 batches → Tier-2 BlockProof. Idempotency keys propagate through all tiers for exactly-once settlement.",
  },
  {
    icon: KeyRound,
    title: "MPC/HSM Patterns",
    description:
      "MPCEngine with Shamir secret sharing and commitment verification. HsmClient with envelope encryption (DEK/KEK) and audit logging for key ceremonies.",
  },
  {
    icon: Activity,
    title: "Observability Support",
    description:
      "ConsoleLogger with structured JSON output. Audit trails for HSM operations, MPC computations, and settlement events with tamper-evident hashing.",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Design",
    description:
      "Timing-safe comparisons for commitment verification. Replay attack prevention with nonce tracking. GCM authentication for envelope encryption.",
  },
];

export default function EnterpriseGrade() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-[var(--background-secondary)] to-[var(--background)]" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--accent-primary)] opacity-[0.02] blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--accent-secondary)] opacity-[0.02] blur-[120px] rounded-full" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--background-secondary)] border border-[var(--border)] text-sm text-[var(--foreground-secondary)] mb-4">
            Why Enterprise Grade
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
            Built for Real Production
          </h2>
          <p className="text-lg text-[var(--foreground-secondary)] max-w-2xl mx-auto">
            Designed with architectural patterns proven in mission-critical systems
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 lg:p-8 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-all duration-300"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--accent-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="inline-flex p-3 rounded-xl bg-[var(--background-secondary)] border border-[var(--border)] group-hover:border-[var(--border-accent)] transition-colors duration-300 mb-5">
                  <feature.icon
                    size={24}
                    className="text-[var(--accent-primary)]"
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[var(--foreground-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architecture Diagram Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 p-8 rounded-2xl bg-[var(--background-secondary)] border border-[var(--border)]"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Left: Diagram */}
            <div className="flex-1 w-full">
              <div className="relative aspect-[16/9] rounded-xl bg-[var(--background)] border border-[var(--border)] overflow-hidden">
                {/* Simplified Architecture Visualization */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 800 450"
                  fill="none"
                >
                  {/* Grid Lines */}
                  <defs>
                    <pattern
                      id="grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="rgba(255,255,255,0.03)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />

                  {/* Center Hexagon - Domain */}
                  <g transform="translate(400, 225)">
                    <polygon
                      points="0,-80 69.3,-40 69.3,40 0,80 -69.3,40 -69.3,-40"
                      fill="rgba(0,212,255,0.1)"
                      stroke="rgba(0,212,255,0.4)"
                      strokeWidth="2"
                    />
                    <text
                      textAnchor="middle"
                      y="5"
                      fill="rgba(255,255,255,0.8)"
                      fontSize="14"
                      fontFamily="Inter"
                    >
                      Domain
                    </text>
                  </g>

                  {/* Ports - Outer Ring (pre-calculated coordinates) */}
                  {[
                    { label: "MPC", x1: 440, y1: 156, x2: 480, y2: 86 },
                    { label: "Settlement", x1: 480, y1: 225, x2: 560, y2: 225 },
                    { label: "Traceability", x1: 440, y1: 294, x2: 480, y2: 364 },
                    { label: "HSM", x1: 360, y1: 294, x2: 320, y2: 364 },
                    { label: "Credentials", x1: 320, y1: 225, x2: 240, y2: 225 },
                    { label: "Privacy", x1: 360, y1: 156, x2: 320, y2: 86 },
                  ].map((port, i) => (
                    <g key={i}>
                      <line
                        x1={port.x1}
                        y1={port.y1}
                        x2={port.x2}
                        y2={port.y2}
                        stroke="rgba(0,212,255,0.2)"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <circle
                        cx={port.x2}
                        cy={port.y2}
                        r="35"
                        fill="rgba(17,17,17,0.9)"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                      />
                      <text
                        x={port.x2}
                        y={port.y2 + 4}
                        textAnchor="middle"
                        fill="rgba(255,255,255,0.6)"
                        fontSize="11"
                        fontFamily="Inter"
                      >
                        {port.label}
                      </text>
                    </g>
                  ))}

                  {/* Adapters - Outer (pre-calculated coordinates) */}
                  {[
                    { label: "Kyber", x: 540, y: 104, portX: 498, portY: 86 },
                    { label: "Solana", x: 680, y: 225, portX: 595, portY: 225 },
                    { label: "Fabric", x: 540, y: 346, portX: 498, portY: 364 },
                  ].map((adapter, i) => (
                    <g key={i}>
                      <line
                        x1={adapter.portX}
                        y1={adapter.portY}
                        x2={adapter.x}
                        y2={adapter.y}
                        stroke="rgba(0,184,204,0.15)"
                        strokeWidth="1"
                      />
                      <rect
                        x={adapter.x - 30}
                        y={adapter.y - 15}
                        width="60"
                        height="30"
                        rx="4"
                        fill="rgba(0,184,204,0.1)"
                        stroke="rgba(0,184,204,0.3)"
                        strokeWidth="1"
                      />
                      <text
                        x={adapter.x}
                        y={adapter.y + 4}
                        textAnchor="middle"
                        fill="rgba(0,212,255,0.8)"
                        fontSize="10"
                        fontFamily="Inter"
                      >
                        {adapter.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Right: Description */}
            <div className="flex-1 lg:max-w-md">
              <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">
                Clean Architecture
              </h3>
              <p className="text-[var(--foreground-secondary)] leading-relaxed mb-6">
                Our hexagonal architecture ensures your domain logic remains
                pure and testable. Ports define contracts, adapters implement
                infrastructure—swap out any component without touching business
                rules.
              </p>
              <ul className="space-y-3">
                {[
                  "Domain-driven with TraceabilityLedger, CredentialRegistry",
                  "Infrastructure independence via port interfaces",
                  "Fabric, Corda, Besu adapters included",
                  "Multi-rail settlement: SOL, BTC, Fiat (ISO 20022)",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-[var(--foreground-secondary)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
