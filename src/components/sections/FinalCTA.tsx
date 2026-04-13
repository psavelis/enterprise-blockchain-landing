"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { GitBranch, BookOpen, MessageSquare, ArrowRight, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function FinalCTA() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText("npm install @psavelis/enterprise-blockchain");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] to-[var(--background-secondary)]" />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--accent-primary)] opacity-[0.04] blur-[150px] rounded-full" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-6">
            Start Building Quantum-Safe
            <br />
            <span className="text-gradient-accent">Infrastructure Today</span>
          </h2>

          {/* Subheadline */}
          <p className="text-lg text-[var(--foreground-secondary)] mb-10 max-w-xl mx-auto">
            Join the architects and engineers who trust enterprise-blockchain
            for their most critical systems.
          </p>

          {/* Install Command */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-8"
          >
            <button
              onClick={handleCopy}
              className="group flex items-center gap-3 px-8 py-5 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--border-accent)] transition-all duration-300"
            >
              <Terminal size={20} className="text-[var(--accent-primary)]" />
              <code className="text-lg font-mono text-[var(--foreground)]">
                npm install @psavelis/enterprise-blockchain
              </code>
              <span className="text-sm text-[var(--foreground-tertiary)] group-hover:text-[var(--accent-primary)] transition-colors">
                {copied ? "Copied" : "Copy"}
              </span>
            </button>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button size="xl" asChild>
              <Link
                href="https://github.com/psavelis/enterprise-blockchain"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitBranch size={20} />
                View on GitHub
                <ArrowRight size={16} />
              </Link>
            </Button>
            <Button size="xl" variant="secondary" asChild>
              <Link
                href="https://docs.enterprise-blockchain.dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BookOpen size={20} />
                Read Documentation
              </Link>
            </Button>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 text-sm"
          >
            <Link
              href="https://github.com/psavelis/enterprise-blockchain/discussions"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors"
            >
              <MessageSquare size={16} />
              Join the Discussion
            </Link>
            <span className="text-[var(--border)]">|</span>
            <Link
              href="https://github.com/psavelis/enterprise-blockchain/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors"
            >
              Contribute
            </Link>
            <span className="text-[var(--border)]">|</span>
            <Link
              href="https://github.com/psavelis/enterprise-blockchain/blob/main/SECURITY.md"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors"
            >
              Security Policy
            </Link>
            <span className="text-[var(--border)]">|</span>
            <Link
              href="https://github.com/psavelis/enterprise-blockchain/blob/main/CHANGELOG.md"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors"
            >
              Changelog
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
