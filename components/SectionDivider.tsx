"use client";

import { motion } from "framer-motion";

export default function SectionDivider({ label }: { label?: string }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-6 sm:px-8 lg:px-10">
      <div className="h-px flex-1 bg-line" />
      <motion.svg
        width="64"
        height="20"
        viewBox="0 0 64 20"
        fill="none"
        initial={{ opacity: 0.3 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <path
          d="M0 10 H20 L25 2 L31 18 L36 10 H64"
          stroke="#34E8C4"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
      {label && <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint">{label}</span>}
      <div className="h-px flex-1 bg-line" />
    </div>
  );
}
