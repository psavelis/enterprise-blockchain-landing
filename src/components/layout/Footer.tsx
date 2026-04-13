"use client";

import Link from "next/link";
import Image from "next/image";
import { GitBranch } from "lucide-react";

const footerLinks = {
  product: [
    { label: "npm Package", href: "https://www.npmjs.com/package/@psavelis/enterprise-blockchain" },
    { label: "GitHub Repository", href: "https://github.com/psavelis/enterprise-blockchain" },
    { label: "README", href: "https://github.com/psavelis/enterprise-blockchain#readme" },
    { label: "Issues", href: "https://github.com/psavelis/enterprise-blockchain/issues" },
  ],
  modules: [
    { label: "/mpc", desc: "Post-quantum crypto" },
    { label: "/stark-settlement", desc: "Recursive proofs" },
    { label: "/hsm", desc: "Key management" },
    { label: "/p2mr", desc: "BIP-360 outputs" },
    { label: "/traceability", desc: "Supply chain" },
    { label: "/credentialing", desc: "Credentials" },
  ],
  resources: [
    { label: "GitHub", href: "https://github.com/psavelis/enterprise-blockchain" },
    { label: "Issues", href: "https://github.com/psavelis/enterprise-blockchain/issues" },
    { label: "npm", href: "https://www.npmjs.com/package/@psavelis/enterprise-blockchain" },
  ],
  legal: [
    { label: "Apache 2.0 License", href: "https://github.com/psavelis/enterprise-blockchain/blob/main/LICENSE" },
  ],
};

const socialLinks = [
  { icon: GitBranch, href: "https://github.com/psavelis/enterprise-blockchain", label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--background-secondary)]">
      <div className="container-custom py-16">
        {/* Main Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/enterprise-blockchain-logo.jpeg"
                alt="Enterprise Blockchain"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="text-lg font-semibold text-[var(--foreground)]">
                enterprise-blockchain
              </span>
            </Link>
            <p className="text-sm text-[var(--foreground-secondary)] leading-relaxed mb-6 max-w-xs">
              Production-grade enterprise blockchain modules. Post-quantum
              cryptography, recursive STARK proofs, and multi-rail settlement.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[var(--background-tertiary)] border border-[var(--border)] hover:border-[var(--border-hover)] text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">
              Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Modules */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">
              Modules
            </h4>
            <ul className="space-y-2">
              {footerLinks.modules.map((mod) => (
                <li key={mod.label} className="flex flex-col">
                  <span className="text-sm text-[var(--accent-primary)] font-mono">
                    {mod.label}
                  </span>
                  <span className="text-xs text-[var(--foreground-tertiary)]">
                    {mod.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">
              License
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--foreground-tertiary)]">
            &copy; {new Date().getFullYear()} psavelis. Open source under Apache 2.0 License.
          </p>
          <div className="flex items-center gap-4 text-sm text-[var(--foreground-tertiary)]">
            <span>Built with</span>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 rounded bg-[var(--background-tertiary)] border border-[var(--border)] font-mono text-xs">
                Next.js
              </span>
              <span className="px-2 py-1 rounded bg-[var(--background-tertiary)] border border-[var(--border)] font-mono text-xs">
                TypeScript
              </span>
              <span className="px-2 py-1 rounded bg-[var(--background-tertiary)] border border-[var(--border)] font-mono text-xs">
                Tailwind
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
