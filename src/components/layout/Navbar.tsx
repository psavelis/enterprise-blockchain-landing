"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GitBranch, ExternalLink, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#modules", label: "Modules" },
  { href: "#demo", label: "Live Demo" },
  { href: "#use-cases", label: "Use Cases" },
  { href: "https://github.com/psavelis/enterprise-blockchain", label: "GitHub", external: true },
  { href: "https://docs.enterprise-blockchain.dev", label: "Docs", external: true },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyInstall = async () => {
    await navigator.clipboard.writeText("npm install @psavelis/enterprise-blockchain");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "glass-strong py-3"
            : "bg-transparent py-5"
        )}
      >
        <nav className="container-custom flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Image
                src="/enterprise-blockchain-logo.jpeg"
                alt="Enterprise Blockchain"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <div className="absolute inset-0 rounded-lg bg-[var(--accent-primary)] opacity-0 blur-xl group-hover:opacity-30 transition-opacity duration-300" />
            </div>
            <span className="text-lg font-semibold text-[var(--foreground)] hidden sm:block">
              enterprise-blockchain
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-sm text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors duration-200 flex items-center gap-1"
              >
                {link.label}
                {link.external && <ExternalLink size={12} className="opacity-50" />}
              </Link>
            ))}
          </div>

          {/* Install Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleCopyInstall}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--background-secondary)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-all duration-200 group"
            >
              <Terminal size={14} className="text-[var(--accent-primary)]" />
              <code className="text-sm text-[var(--foreground-secondary)] group-hover:text-[var(--foreground)] font-mono">
                {copied ? "Copied!" : "npm install"}
              </code>
            </button>
            <Button asChild>
              <Link
                href="https://github.com/psavelis/enterprise-blockchain"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitBranch size={16} />
                Star on GitHub
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 bottom-0 w-72 bg-[var(--background-secondary)] border-l border-[var(--border)] p-6 pt-20"
            >
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors duration-200 flex items-center gap-2 py-2"
                  >
                    {link.label}
                    {link.external && <ExternalLink size={14} className="opacity-50" />}
                  </Link>
                ))}
                <hr className="border-[var(--border)] my-2" />
                <button
                  onClick={handleCopyInstall}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg bg-[var(--background-tertiary)] border border-[var(--border)] transition-all duration-200"
                >
                  <Terminal size={14} className="text-[var(--accent-primary)]" />
                  <code className="text-sm text-[var(--foreground-secondary)] font-mono">
                    {copied ? "Copied!" : "npm install @psavelis/..."}
                  </code>
                </button>
                <Button className="w-full mt-2" asChild>
                  <Link
                    href="https://github.com/psavelis/enterprise-blockchain"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitBranch size={16} />
                    Star on GitHub
                  </Link>
                </Button>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
