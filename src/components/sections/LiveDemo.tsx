"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  RefreshCw,
  CheckCircle2,
  Loader2,
  Shield,
  Layers,
  Key,
  Zap,
  Globe,
  Bitcoin,
  Landmark,
  Lock,
  Unlock,
  ArrowDownUp,
  GitMerge,
  Binary,
  Cpu,
  Database,
  Network,
  Radio,
  Fingerprint,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type Phase = "idle" | "keys" | "transactions" | "aggregation" | "settlement" | "complete";

interface Participant {
  id: string;
  name: string;
  location: string;
  x: number;
  y: number;
  color: string;
  hasKeys: boolean;
}

interface Transaction {
  id: string;
  from: string;
  to: string;
  amount: string;
  status: "pending" | "signed" | "proved" | "settled";
  proofId?: string;
}

interface ProofNode {
  id: string;
  type: "base" | "tier1" | "tier2";
  children: string[];
  status: "pending" | "generating" | "complete";
  x: number;
  y: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

const PARTICIPANTS: Participant[] = [
  { id: "bank-a", name: "Bank A", location: "Singapore", x: 15, y: 30, color: "#00d4ff", hasKeys: false },
  { id: "bank-b", name: "Bank B", location: "London", x: 85, y: 30, color: "#a855f7", hasKeys: false },
  { id: "bank-c", name: "Bank C", location: "New York", x: 15, y: 70, color: "#22c55e", hasKeys: false },
  { id: "bank-d", name: "Bank D", location: "Tokyo", x: 85, y: 70, color: "#f59e0b", hasKeys: false },
];

const SETTLEMENT_RAILS = [
  { id: "solana", name: "Solana", icon: Zap, color: "#9945FF", slot: "287,456,123" },
  { id: "bitcoin", name: "Bitcoin", icon: Bitcoin, color: "#F7931A", txid: "3a7f...8c2d" },
  { id: "fiat", name: "ISO 20022", icon: Landmark, color: "#00d4ff", msgId: "pain.001" },
];

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function ParticipantNode({
  participant,
  isActive,
  showKeys,
  pulseDelay = 0
}: {
  participant: Participant;
  isActive: boolean;
  showKeys: boolean;
  pulseDelay?: number;
}) {
  return (
    <motion.div
      className="absolute flex flex-col items-center"
      style={{ left: `${participant.x}%`, top: `${participant.y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: pulseDelay * 0.1, type: "spring", stiffness: 200 }}
    >
      {/* Pulse ring */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 80,
              height: 80,
              border: `2px solid ${participant.color}`,
              opacity: 0.3
            }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </AnimatePresence>

      {/* Main node */}
      <motion.div
        className="relative w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${participant.color}20, ${participant.color}10)`,
          border: `2px solid ${participant.color}40`,
          boxShadow: isActive ? `0 0 30px ${participant.color}40` : "none"
        }}
        animate={isActive ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 1.5, repeat: isActive ? Infinity : 0 }}
      >
        {showKeys ? (
          <motion.div
            initial={{ rotateY: 90 }}
            animate={{ rotateY: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Key size={24} style={{ color: participant.color }} />
          </motion.div>
        ) : (
          <Landmark size={24} style={{ color: participant.color }} />
        )}

        {/* Key badge */}
        <AnimatePresence>
          {participant.hasKeys && (
            <motion.div
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Lock size={10} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Label */}
      <div className="mt-2 text-center">
        <div className="text-xs font-medium text-[var(--foreground)]">{participant.name}</div>
        <div className="text-[10px] text-[var(--foreground-tertiary)]">{participant.location}</div>
      </div>
    </motion.div>
  );
}

function TransactionParticle({
  from,
  to,
  delay,
  onComplete
}: {
  from: Participant;
  to: Participant;
  delay: number;
  onComplete?: () => void;
}) {
  return (
    <motion.div
      className="absolute w-3 h-3 rounded-full z-20"
      style={{
        background: `linear-gradient(135deg, ${from.color}, ${to.color})`,
        boxShadow: `0 0 10px ${from.color}`,
        left: `${from.x}%`,
        top: `${from.y}%`,
      }}
      initial={{ scale: 0 }}
      animate={{
        left: [`${from.x}%`, `${to.x}%`],
        top: [`${from.y}%`, `${to.y}%`],
        scale: [0, 1, 1, 0],
      }}
      transition={{
        duration: 1.2,
        delay,
        ease: "easeInOut",
      }}
      onAnimationComplete={onComplete}
    />
  );
}

function ConnectionLine({
  from,
  to,
  isActive,
}: {
  from: Participant;
  to: Participant;
  isActive: boolean;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${from.x}%`,
        top: `${from.y}%`,
        width: `${Math.abs(to.x - from.x)}%`,
        height: `${Math.abs(to.y - from.y)}%`,
        transform: `translate(${to.x < from.x ? '-100%' : '0'}, ${to.y < from.y ? '-100%' : '0'})`,
        zIndex: 5,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: isActive ? 0.8 : 0.25 }}
      transition={{ duration: 0.5 }}
    >
      <svg
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id={`grad-${from.id}-${to.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={from.color} />
            <stop offset="100%" stopColor={to.color} />
          </linearGradient>
        </defs>
        <motion.line
          x1={to.x < from.x ? "100%" : "0%"}
          y1={to.y < from.y ? "100%" : "0%"}
          x2={to.x < from.x ? "0%" : "100%"}
          y2={to.y < from.y ? "0%" : "100%"}
          stroke={`url(#grad-${from.id}-${to.id})`}
          strokeWidth={isActive ? 2 : 1}
          strokeDasharray={isActive ? "none" : "4 4"}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8 }}
        />
      </svg>
    </motion.div>
  );
}

function ProofTreeVisualization({
  phase,
  proofProgress,
}: {
  phase: Phase;
  proofProgress: number;
}) {
  const showBase = phase === "aggregation" || phase === "settlement" || phase === "complete";
  const showTier1 = proofProgress >= 0.4;
  const showTier2 = proofProgress >= 0.8;

  const baseProofs = [
    { x: 10, y: 80 }, { x: 25, y: 80 }, { x: 40, y: 80 }, { x: 55, y: 80 },
    { x: 70, y: 80 }, { x: 85, y: 80 }, { x: 17.5, y: 80 }, { x: 77.5, y: 80 },
  ];

  const tier1Proofs = [
    { x: 25, y: 50, connects: [0, 1, 6] },
    { x: 75, y: 50, connects: [4, 5, 7] },
  ];

  return (
    <div className="relative w-full h-full">
      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full">
        {/* Base to Tier1 connections */}
        {showTier1 && tier1Proofs.map((t1, i) => (
          t1.connects.map((baseIdx) => (
            <motion.line
              key={`t1-${i}-b-${baseIdx}`}
              x1={`${baseProofs[baseIdx]?.x ?? 0}%`}
              y1={`${baseProofs[baseIdx]?.y ?? 0}%`}
              x2={`${t1.x}%`}
              y2={`${t1.y}%`}
              stroke="var(--accent-primary)"
              strokeWidth={1.5}
              strokeOpacity={0.4}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            />
          ))
        ))}

        {/* Tier1 to Tier2 connections */}
        {showTier2 && tier1Proofs.map((t1, i) => (
          <motion.line
            key={`t2-t1-${i}`}
            x1={`${t1.x}%`}
            y1={`${t1.y}%`}
            x2="50%"
            y2="20%"
            stroke="#a855f7"
            strokeWidth={2}
            strokeOpacity={0.6}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          />
        ))}
      </svg>

      {/* Base proofs */}
      {showBase && baseProofs.slice(0, 6).map((pos, i) => (
        <motion.div
          key={`base-${i}`}
          className="absolute w-8 h-8 rounded-lg flex items-center justify-center"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transform: "translate(-50%, -50%)",
            background: "linear-gradient(135deg, #22c55e20, #22c55e10)",
            border: "1px solid #22c55e40",
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.05 }}
        >
          <Binary size={14} className="text-green-400" />
        </motion.div>
      ))}

      {/* Tier-1 proofs */}
      {showTier1 && tier1Proofs.map((pos, i) => (
        <motion.div
          key={`tier1-${i}`}
          className="absolute w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transform: "translate(-50%, -50%)",
            background: "linear-gradient(135deg, var(--accent-primary)20, var(--accent-primary)10)",
            border: "2px solid var(--accent-primary)40",
            boxShadow: "0 0 20px var(--accent-glow)",
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.1 }}
        >
          <Layers size={20} className="text-[var(--accent-primary)]" />
        </motion.div>
      ))}

      {/* Tier-2 block proof */}
      {showTier2 && (
        <motion.div
          className="absolute w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{
            left: "50%",
            top: "20%",
            transform: "translate(-50%, -50%)",
            background: "linear-gradient(135deg, #a855f720, #a855f710)",
            border: "2px solid #a855f760",
            boxShadow: "0 0 30px #a855f740",
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 15 }}
        >
          <GitMerge size={24} className="text-purple-400" />
        </motion.div>
      )}

      {/* Labels */}
      {showBase && (
        <motion.div
          className="absolute left-1/2 bottom-2 -translate-x-1/2 text-[10px] text-[var(--foreground-tertiary)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Base Proofs (6 tx)
        </motion.div>
      )}
      {showTier1 && (
        <motion.div
          className="absolute left-1/2 text-[10px] text-[var(--foreground-tertiary)]"
          style={{ top: "58%", transform: "translateX(-50%)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Tier-1 Aggregation
        </motion.div>
      )}
      {showTier2 && (
        <motion.div
          className="absolute left-1/2 text-[10px] text-[var(--foreground-tertiary)] font-medium"
          style={{ top: "5%", transform: "translateX(-50%)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Block Proof
        </motion.div>
      )}
    </div>
  );
}

function SettlementRailsVisualization({
  isActive,
  completedRails,
}: {
  isActive: boolean;
  completedRails: string[];
}) {
  return (
    <div className="flex flex-col gap-3 w-full">
      {SETTLEMENT_RAILS.map((rail, i) => {
        const isCompleted = completedRails.includes(rail.id);
        const isProcessing = isActive && !isCompleted && completedRails.length === i;

        return (
          <motion.div
            key={rail.id}
            className="relative flex items-center gap-3 p-3 rounded-xl border transition-all"
            style={{
              background: isCompleted
                ? `linear-gradient(135deg, ${rail.color}15, ${rail.color}05)`
                : "var(--background)",
              borderColor: isCompleted
                ? `${rail.color}40`
                : isProcessing
                  ? `${rail.color}60`
                  : "var(--border)",
              boxShadow: isProcessing ? `0 0 20px ${rail.color}30` : "none",
            }}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            {/* Processing animation */}
            {isProcessing && (
              <motion.div
                className="absolute inset-0 rounded-xl"
                style={{
                  background: `linear-gradient(90deg, transparent, ${rail.color}20, transparent)`,
                }}
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}

            {/* Icon */}
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background: `${rail.color}20`,
                border: `1px solid ${rail.color}40`
              }}
            >
              {isProcessing ? (
                <Loader2 size={20} className="animate-spin" style={{ color: rail.color }} />
              ) : isCompleted ? (
                <CheckCircle2 size={20} className="text-green-400" />
              ) : (
                <rail.icon size={20} style={{ color: rail.color }} />
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-[var(--foreground)]">{rail.name}</div>
              <div className="text-xs text-[var(--foreground-tertiary)] font-mono">
                {rail.id === "solana" && `slot: ${rail.slot}`}
                {rail.id === "bitcoin" && `txid: ${rail.txid}`}
                {rail.id === "fiat" && rail.msgId}
              </div>
            </div>

            {/* Status */}
            <div className="text-xs">
              {isCompleted ? (
                <span className="text-green-400">Settled</span>
              ) : isProcessing ? (
                <span style={{ color: rail.color }}>Processing...</span>
              ) : (
                <span className="text-[var(--foreground-tertiary)]">Pending</span>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function DataPanel({
  title,
  icon: Icon,
  data,
  highlight = false
}: {
  title: string;
  icon: React.ElementType;
  data: Record<string, string | number>;
  highlight?: boolean;
}) {
  return (
    <motion.div
      className="p-4 rounded-xl border"
      style={{
        background: highlight ? "var(--accent-primary)08" : "var(--background)",
        borderColor: highlight ? "var(--accent-primary)30" : "var(--border)",
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className={highlight ? "text-[var(--accent-primary)]" : "text-[var(--foreground-tertiary)]"} />
        <span className="text-sm font-medium text-[var(--foreground)]">{title}</span>
      </div>
      <div className="space-y-1.5">
        {Object.entries(data).map(([key, value]) => (
          <div key={key} className="flex justify-between text-xs">
            <span className="text-[var(--foreground-tertiary)]">{key}</span>
            <span className="text-[var(--foreground-secondary)] font-mono">{value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function PhaseIndicator({
  phases,
  currentPhase
}: {
  phases: { id: Phase; label: string; icon: React.ElementType }[];
  currentPhase: Phase;
}) {
  const currentIndex = phases.findIndex(p => p.id === currentPhase);

  return (
    <div className="flex items-center justify-center gap-1 mb-8">
      {phases.map((phase, i) => {
        const isActive = phase.id === currentPhase;
        const isComplete = i < currentIndex;
        const Icon = phase.icon;

        return (
          <div key={phase.id} className="flex items-center">
            <motion.div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: isActive
                  ? "var(--accent-primary)15"
                  : isComplete
                    ? "#22c55e15"
                    : "transparent",
                border: `1px solid ${isActive ? "var(--accent-primary)40" : isComplete ? "#22c55e40" : "var(--border)"}`,
              }}
              animate={isActive ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {isComplete ? (
                <CheckCircle2 size={14} className="text-green-400" />
              ) : isActive ? (
                <Loader2 size={14} className="text-[var(--accent-primary)] animate-spin" />
              ) : (
                <Icon size={14} className="text-[var(--foreground-tertiary)]" />
              )}
              <span
                className="text-xs font-medium"
                style={{
                  color: isActive
                    ? "var(--accent-primary)"
                    : isComplete
                      ? "#22c55e"
                      : "var(--foreground-tertiary)"
                }}
              >
                {phase.label}
              </span>
            </motion.div>
            {i < phases.length - 1 && (
              <div
                className="w-8 h-[1px] mx-1"
                style={{
                  background: i < currentIndex
                    ? "#22c55e60"
                    : "var(--border)"
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────────────────

export default function LiveDemo() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [participants, setParticipants] = useState<Participant[]>(PARTICIPANTS);
  const [activeTransactions, setActiveTransactions] = useState<{from: string; to: string; delay: number}[]>([]);
  const [proofProgress, setProofProgress] = useState(0);
  const [completedRails, setCompletedRails] = useState<string[]>([]);
  const [totalTime, setTotalTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const phases: { id: Phase; label: string; icon: React.ElementType }[] = [
    { id: "keys", label: "Key Ceremony", icon: Key },
    { id: "transactions", label: "Transactions", icon: ArrowDownUp },
    { id: "aggregation", label: "Aggregation", icon: GitMerge },
    { id: "settlement", label: "Settlement", icon: Globe },
  ];

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  const runDemo = useCallback(async () => {
    setIsRunning(true);
    setPhase("idle");
    setParticipants(PARTICIPANTS.map(p => ({ ...p, hasKeys: false })));
    setActiveTransactions([]);
    setProofProgress(0);
    setCompletedRails([]);
    const startTime = Date.now();

    // Phase 1: Key Ceremony
    await sleep(300);
    setPhase("keys");
    for (let i = 0; i < PARTICIPANTS.length; i++) {
      await sleep(400);
      setParticipants(prev => prev.map((p, idx) =>
        idx === i ? { ...p, hasKeys: true } : p
      ));
    }
    await sleep(600);

    // Phase 2: Transactions
    setPhase("transactions");
    const txPairs = [
      { from: "bank-a", to: "bank-b", delay: 0 },
      { from: "bank-c", to: "bank-d", delay: 0.2 },
      { from: "bank-b", to: "bank-c", delay: 0.4 },
      { from: "bank-d", to: "bank-a", delay: 0.6 },
      { from: "bank-a", to: "bank-d", delay: 0.8 },
      { from: "bank-b", to: "bank-c", delay: 1.0 },
    ];
    setActiveTransactions(txPairs);
    await sleep(2500);
    setActiveTransactions([]);

    // Phase 3: Proof Aggregation
    setPhase("aggregation");
    for (let i = 0; i <= 100; i += 5) {
      setProofProgress(i / 100);
      await sleep(80);
    }
    await sleep(400);

    // Phase 4: Settlement
    setPhase("settlement");
    for (const rail of SETTLEMENT_RAILS) {
      await sleep(800);
      setCompletedRails(prev => [...prev, rail.id]);
    }
    await sleep(500);

    // Complete
    setPhase("complete");
    setTotalTime(Date.now() - startTime);
    setIsRunning(false);
  }, []);

  const resetDemo = () => {
    setPhase("idle");
    setParticipants(PARTICIPANTS.map(p => ({ ...p, hasKeys: false })));
    setActiveTransactions([]);
    setProofProgress(0);
    setCompletedRails([]);
    setTotalTime(0);
    setIsRunning(false);
  };

  const getActiveParticipantId = () => {
    if (phase === "keys") {
      const withoutKeys = participants.find(p => !p.hasKeys);
      return withoutKeys?.id;
    }
    return null;
  };

  return (
    <section id="demo" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--background)]" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-[var(--accent-primary)] opacity-[0.02] blur-[200px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-500 opacity-[0.02] blur-[200px] rounded-full" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--background-secondary)] border border-[var(--border)] text-sm text-[var(--foreground-secondary)] mb-4">
            Interactive Visualization
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
            See It in Action
          </h2>
          <p className="text-lg text-[var(--foreground-secondary)] max-w-2xl mx-auto">
            Watch quantum-safe cross-border settlement in real-time
          </p>
        </motion.div>

        {/* Phase Indicator */}
        {phase !== "idle" && (
          <PhaseIndicator phases={phases} currentPhase={phase} />
        )}

        {/* Main Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          <div className="rounded-2xl bg-[var(--background-secondary)] border border-[var(--border)] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-sm text-[var(--foreground-tertiary)] font-mono">
                  stark-settlement-visualizer
                </span>
              </div>
              {totalTime > 0 && (
                <div className="flex items-center gap-2 text-xs text-[var(--foreground-tertiary)]">
                  <CheckCircle2 size={14} className="text-green-400" />
                  <span>Completed in {(totalTime / 1000).toFixed(2)}s</span>
                </div>
              )}
            </div>

            {/* Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6 p-6">
              {/* Left Panel - Network Visualization */}
              <div className="lg:col-span-2 space-y-6">
                {/* Network Graph */}
                <div
                  className="relative h-[300px] rounded-xl border border-[var(--border)] overflow-hidden"
                  style={{ background: "linear-gradient(180deg, var(--background) 0%, var(--background-tertiary) 100%)" }}
                >
                  {/* Subtle grid */}
                  <div className="absolute inset-0 grid-pattern opacity-30" />

                  {/* Connection lines */}
                  {participants.map((from, i) =>
                    participants.slice(i + 1).map(to => (
                      <ConnectionLine
                        key={`${from.id}-${to.id}`}
                        from={from}
                        to={to}
                        isActive={phase === "transactions"}
                      />
                    ))
                  )}

                  {/* Transaction particles */}
                  <AnimatePresence>
                    {activeTransactions.map((tx, i) => {
                      const fromP = participants.find(p => p.id === tx.from);
                      const toP = participants.find(p => p.id === tx.to);
                      if (!fromP || !toP) return null;
                      return (
                        <TransactionParticle
                          key={`tx-${i}`}
                          from={fromP}
                          to={toP}
                          delay={tx.delay}
                        />
                      );
                    })}
                  </AnimatePresence>

                  {/* Participant nodes */}
                  {participants.map((p, i) => (
                    <ParticipantNode
                      key={p.id}
                      participant={p}
                      isActive={getActiveParticipantId() === p.id || phase === "transactions"}
                      showKeys={phase === "keys" && !p.hasKeys && getActiveParticipantId() === p.id}
                      pulseDelay={i}
                    />
                  ))}

                  {/* Center label */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <AnimatePresence mode="wait">
                      {phase === "idle" && (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="flex flex-col items-center gap-2"
                        >
                          <Network size={32} className="text-[var(--foreground-tertiary)]" />
                          <span className="text-sm text-[var(--foreground-tertiary)]">
                            Press Run to start
                          </span>
                        </motion.div>
                      )}
                      {phase === "keys" && (
                        <motion.div
                          key="keys"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="flex flex-col items-center gap-2 p-4 rounded-xl glass"
                        >
                          <Fingerprint size={24} className="text-[var(--accent-primary)]" />
                          <span className="text-xs text-[var(--foreground-secondary)]">
                            Generating ML-DSA-65 Keys
                          </span>
                        </motion.div>
                      )}
                      {phase === "transactions" && (
                        <motion.div
                          key="tx"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="flex flex-col items-center gap-2 p-4 rounded-xl glass"
                        >
                          <Radio size={24} className="text-[var(--accent-primary)] animate-pulse" />
                          <span className="text-xs text-[var(--foreground-secondary)]">
                            Broadcasting Transactions
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Proof Aggregation Visualization */}
                <AnimatePresence>
                  {(phase === "aggregation" || phase === "settlement" || phase === "complete") && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="relative h-[180px] rounded-xl border border-[var(--border)] overflow-hidden"
                      style={{ background: "var(--background)" }}
                    >
                      <ProofTreeVisualization phase={phase} proofProgress={proofProgress} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Panel - Data & Settlement */}
              <div className="space-y-4">
                {/* Status Data Panels */}
                <AnimatePresence mode="wait">
                  {phase === "idle" && (
                    <motion.div
                      key="idle-panel"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <DataPanel
                        title="Configuration"
                        icon={Cpu}
                        data={{
                          "Participants": 4,
                          "Batch Size": "4×2 = 8 tx",
                          "Proof System": "STARK",
                          "Signature": "ML-DSA-65",
                        }}
                      />
                      <DataPanel
                        title="Settlement Rails"
                        icon={Globe}
                        data={{
                          "Solana": "Devnet",
                          "Bitcoin": "Testnet",
                          "Fiat": "ISO 20022",
                        }}
                      />
                    </motion.div>
                  )}

                  {phase === "keys" && (
                    <motion.div
                      key="keys-panel"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <DataPanel
                        title="ML-DSA-65 Key Generation"
                        icon={Key}
                        highlight
                        data={{
                          "Algorithm": "Dilithium",
                          "Public Key": "1,952 B",
                          "Secret Key": "4,032 B",
                          "NIST Level": "3 (192-bit)",
                        }}
                      />
                      <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                        <div className="text-xs text-[var(--foreground-tertiary)] mb-2">Progress</div>
                        <div className="flex gap-1">
                          {participants.map((p, i) => (
                            <motion.div
                              key={p.id}
                              className="flex-1 h-2 rounded-full"
                              style={{
                                background: p.hasKeys ? p.color : "var(--background-tertiary)",
                              }}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ delay: i * 0.1 }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {phase === "transactions" && (
                    <motion.div
                      key="tx-panel"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <DataPanel
                        title="Transaction Batch"
                        icon={ArrowDownUp}
                        highlight
                        data={{
                          "Count": 6,
                          "Signature": "ML-DSA-65",
                          "Corridor": "Multi-region",
                          "Status": "Signing...",
                        }}
                      />
                      <DataPanel
                        title="Base Proofs"
                        icon={Binary}
                        data={{
                          "Generated": "6 / 6",
                          "State Transition": "Valid",
                          "Commitment": "0x7a8f...",
                        }}
                      />
                    </motion.div>
                  )}

                  {phase === "aggregation" && (
                    <motion.div
                      key="agg-panel"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <DataPanel
                        title="STARK Aggregation"
                        icon={GitMerge}
                        highlight
                        data={{
                          "Base Proofs": 6,
                          "Tier-1 Proofs": 2,
                          "Block Proof": proofProgress >= 0.8 ? "1" : "Generating...",
                          "Compression": "512×",
                        }}
                      />
                      <div className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                        <div className="flex justify-between text-xs mb-2">
                          <span className="text-[var(--foreground-tertiary)]">Aggregation Progress</span>
                          <span className="text-[var(--accent-primary)]">{Math.round(proofProgress * 100)}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--background-tertiary)] overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              background: "linear-gradient(90deg, var(--accent-primary), #a855f7)",
                              width: `${proofProgress * 100}%`
                            }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {(phase === "settlement" || phase === "complete") && (
                    <motion.div
                      key="settle-panel"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Globe size={16} className="text-[var(--accent-primary)]" />
                        <span className="text-sm font-medium text-[var(--foreground)]">
                          Multi-Rail Settlement
                        </span>
                      </div>
                      <SettlementRailsVisualization
                        isActive={phase === "settlement"}
                        completedRails={completedRails}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3 px-6 py-5 border-t border-[var(--border)] bg-[var(--background)]">
              <Button
                onClick={runDemo}
                disabled={isRunning}
                className="min-w-[160px] h-11"
                size="lg"
              >
                {isRunning ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Running...
                  </>
                ) : phase === "complete" ? (
                  <>
                    <RefreshCw size={18} />
                    Run Again
                  </>
                ) : (
                  <>
                    <Play size={18} />
                    Run Visualization
                  </>
                )}
              </Button>
              {phase !== "idle" && !isRunning && (
                <Button
                  variant="secondary"
                  onClick={resetDemo}
                  className="h-11"
                >
                  <RefreshCw size={16} />
                  Reset
                </Button>
              )}
            </div>
          </div>

          {/* Footer Note */}
          <motion.p
            className="text-center text-sm text-[var(--foreground-tertiary)] mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Interactive simulation demonstrating the 4-phase quantum-safe settlement architecture
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
