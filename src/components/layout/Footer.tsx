"use client";

import Link from "next/link";
import Image from "next/image";
import { GitBranch, Globe, Briefcase, Mail } from "lucide-react";

const footerLinks = {
  product: [
    { label: "Documentation", href: "https://docs.enterprise-blockchain.dev" },
    { label: "API Reference", href: "https://docs.enterprise-blockchain.dev/api" },
    { label: "Examples", href: "https://github.com/psavelis/enterprise-blockchain/tree/main/examples" },
    { label: "Changelog", href: "https://github.com/psavelis/enterprise-blockchain/blob/main/CHANGELOG.md" },
  ],
  packages: [
    { label: "@psavelis/enterprise-crypto", href: "https://www.npmjs.com/package/@psavelis/enterprise-crypto" },
    { label: "@psavelis/enterprise-settlement", href: "https://www.npmjs.com/package/@psavelis/enterprise-settlement" },
    { label: "@psavelis/enterprise-protocols", href: "https://www.npmjs.com/package/@psavelis/enterprise-protocols" },
    { label: "@psavelis/enterprise-blockchain", href: "https://www.npmjs.com/package/@psavelis/enterprise-blockchain" },
  ],
  resources: [
    { label: "GitHub", href: "https://github.com/psavelis/enterprise-blockchain" },
    { label: "Discussions", href: "https://github.com/psavelis/enterprise-blockchain/discussions" },
    { label: "Security", href: "https://github.com/psavelis/enterprise-blockchain/blob/main/SECURITY.md" },
    { label: "Contributing", href: "https://github.com/psavelis/enterprise-blockchain/blob/main/CONTRIBUTING.md" },
  ],
  legal: [
    { label: "Apache 2.0 License", href: "https://github.com/psavelis/enterprise-blockchain/blob/main/LICENSE" },
    { label: "Code of Conduct", href: "https://github.com/psavelis/enterprise-blockchain/blob/main/CODE_OF_CONDUCT.md" },
  ],
};

const socialLinks = [
  { icon: GitBranch, href: "https://github.com/psavelis", label: "GitHub" },
  { icon: Globe, href: "https://twitter.com/psavelis", label: "Twitter" },
  { icon: Briefcase, href: "https://linkedin.com/in/psavelis", label: "LinkedIn" },
  { icon: Mail, href: "mailto:contact@enterprise-blockchain.dev", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--background-secondary)]">
      <div className="container-custom py-16">
        {/* Main Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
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
              Product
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

          {/* Packages Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">
              Packages
            </h4>
            <ul className="space-y-3">
              {footerLinks.packages.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors font-mono"
                  >
                    {link.label.replace("@psavelis/", "")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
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

          {/* Legal Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">
              Legal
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
