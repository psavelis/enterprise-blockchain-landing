"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Package,
  Heart,
  GraduationCap,
  Building,
  Wallet,
  GitMerge,
} from "lucide-react";

const useCases = [
  {
    icon: Globe,
    title: "Cross-Border Settlement",
    description:
      "Hybrid KEM (X25519 + ML-KEM-768) for quantum-safe FX settlement. STARK aggregation across Solana, Bitcoin, and ISO 20022 fiat rails.",
    tags: ["HybridKem", "STARK", "Multi-Rail"],
  },
  {
    icon: GitMerge,
    title: "Quantum-Safe Payments",
    description:
      "P2MR (Pay-to-Merkle-Root) outputs with BIP-360 pattern. Only Merkle roots on-chain—no public keys exposed until spend time. Eliminates 'harvest now, decrypt later' threat.",
    tags: ["P2MR", "ML-DSA-65", "Merkle"],
  },
  {
    icon: Package,
    title: "Supply Chain Traceability",
    description:
      "TraceabilityLedger with lot registration, shipment dispatch, and temperature telemetry. Automated recall assessment based on supplier and cold-chain thresholds.",
    tags: ["Fabric", "Recall", "Telemetry"],
  },
  {
    icon: Heart,
    title: "Aid Distribution",
    description:
      "Aid voucher reconciliation with disbursement tracking and settlement finality. Cryptographic proof of delivery for humanitarian operations.",
    tags: ["Reconciliation", "Vouchers", "Audit"],
  },
  {
    icon: GraduationCap,
    title: "Credential Verification",
    description:
      "CredentialRegistry with provider registration, license issuance, and clearance evaluation. Hospital staffing clearance with jurisdiction-aware credential checks.",
    tags: ["Corda", "Clearance", "Medical"],
  },
  {
    icon: Building,
    title: "Secure Key Management",
    description:
      "MPCEngine with Shamir secret sharing for sealed-bid auctions. HsmClient envelope encryption with DEK/KEK patterns and audit logging.",
    tags: ["MPC", "HSM", "Auction"],
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-[var(--background-secondary)] to-[var(--background)]" />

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
            Potential Applications
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
            Use Cases
          </h2>
          <p className="text-lg text-[var(--foreground-secondary)] max-w-2xl mx-auto">
            Example applications that can be built with these modules
          </p>
        </motion.div>

        {/* Use Cases Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-all duration-300"
            >
              {/* Icon */}
              <div className="inline-flex p-3 rounded-xl bg-[var(--background-secondary)] border border-[var(--border)] group-hover:border-[var(--border-accent)] transition-colors duration-300 mb-5">
                <useCase.icon
                  size={24}
                  className="text-[var(--accent-primary)]"
                />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-3">
                {useCase.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[var(--foreground-secondary)] leading-relaxed mb-4">
                {useCase.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {useCase.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-[var(--background-secondary)] text-xs text-[var(--foreground-tertiary)] border border-[var(--border)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
