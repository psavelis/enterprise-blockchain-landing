"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Shield, Layers, Network } from "lucide-react";

const modules = [
  {
    name: "/mpc + /hsm + /p2mr",
    title: "Cryptography",
    description:
      "Post-quantum cryptographic primitives with ML-KEM-768 (Kyber) and ML-DSA-65 (Dilithium). BIP-360 P2MR Merkle root outputs, MPC secret sharing, and HSM envelope encryption.",
    icon: Shield,
    features: [
      "HybridKem (X25519 + ML-KEM-768)",
      "MlDsaSigner (ML-DSA-65)",
      "P2MR Merkle Root Outputs",
      "MPCEngine with Shamir Shares",
      "HsmClient Envelope Encryption",
    ],
    color: "from-cyan-500/20 to-blue-500/20",
    borderColor: "hover:border-cyan-500/30",
    href: "https://github.com/psavelis/enterprise-blockchain/tree/main/modules/mpc",
  },
  {
    name: "/stark-settlement",
    title: "Settlement",
    description:
      "STARK-based settlement layer with 3-tier recursive proof aggregation. Multi-rail settlement across Solana, Bitcoin, and Fiat (ISO 20022).",
    icon: Layers,
    features: [
      "LedgerService with ML-DSA-65",
      "AggregatorService (Tier-1/Tier-2)",
      "SettlementService Multi-Rail",
      "Solana + Bitcoin + Fiat Adapters",
      "Stone Prover Integration",
    ],
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "hover:border-purple-500/30",
    href: "https://github.com/psavelis/enterprise-blockchain/tree/main/modules/stark-settlement",
  },
  {
    name: "/traceability + /credentialing + /protocols",
    title: "Domain & Adapters",
    description:
      "Domain modules for supply chain and credentialing with enterprise blockchain adapters for Hyperledger Fabric, R3 Corda, and Besu.",
    icon: Network,
    features: [
      "TraceabilityLedger + Recall",
      "CredentialRegistry + Clearance",
      "Fabric Gateway Adapter",
      "Corda REST Integration",
      "Besu Privacy Groups",
    ],
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "hover:border-emerald-500/30",
    href: "https://github.com/psavelis/enterprise-blockchain/tree/main/modules/traceability",
  },
];

export default function CoreModules() {
  return (
    <section id="modules" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent-primary)] opacity-[0.02] blur-[150px] rounded-full" />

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
            Core Packages
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
            Core Packages
          </h2>
          <p className="text-lg text-[var(--foreground-secondary)] max-w-2xl mx-auto">
            Modular subpath exports forming the foundation of the enterprise-blockchain library
          </p>
        </motion.div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {modules.map((module, index) => (
            <motion.div
              key={module.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={module.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block h-full p-6 lg:p-8 rounded-2xl bg-[var(--background-secondary)] border border-[var(--border)] ${module.borderColor} transition-all duration-300 hover:translate-y-[-4px]`}
              >
                {/* Icon */}
                <div
                  className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${module.color} mb-6`}
                >
                  <module.icon
                    size={28}
                    className="text-[var(--accent-primary)]"
                  />
                </div>

                {/* Package Name */}
                <code className="block text-xs text-[var(--foreground-tertiary)] font-mono mb-2">
                  {module.name}
                </code>

                {/* Title */}
                <h3 className="text-xl font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
                  {module.title}
                  <ArrowUpRight
                    size={18}
                    className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 text-[var(--accent-primary)]"
                  />
                </h3>

                {/* Description */}
                <p className="text-[var(--foreground-secondary)] text-sm leading-relaxed mb-6">
                  {module.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {module.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-[var(--foreground-tertiary)]"
                    >
                      <span className="w-1 h-1 rounded-full bg-[var(--accent-primary)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Install All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-[var(--foreground-tertiary)] mb-4">
            Install the complete suite with a single command
          </p>
          <code className="inline-block px-6 py-3 rounded-xl bg-[var(--background-secondary)] border border-[var(--border)] text-[var(--foreground)] font-mono text-sm">
            npm install @psavelis/enterprise-blockchain
          </code>
        </motion.div>
      </div>
    </section>
  );
}
