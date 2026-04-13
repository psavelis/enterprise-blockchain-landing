"use client";

import { motion } from "framer-motion";
import { Shield, FileCode2, Zap } from "lucide-react";

const trustItems = [
  {
    icon: Shield,
    value: "Apache 2.0",
    label: "License",
  },
  {
    icon: FileCode2,
    value: "100%",
    label: "TypeScript",
  },
  {
    icon: Zap,
    value: "Minimal",
    label: "Dependencies",
  },
];

export default function TrustBar() {
  return (
    <section className="relative py-12 border-y border-[var(--border)] bg-[var(--background-secondary)]/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16"
        >
          {trustItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center gap-3 group"
            >
              <div className="p-2 rounded-lg bg-[var(--background-tertiary)] border border-[var(--border)] group-hover:border-[var(--border-accent)] transition-colors duration-300">
                <item.icon
                  size={18}
                  className="text-[var(--accent-primary)]"
                />
              </div>
              <div>
                <div className="text-lg font-semibold text-[var(--foreground)]">
                  {item.value}
                </div>
                <div className="text-xs text-[var(--foreground-tertiary)] uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
