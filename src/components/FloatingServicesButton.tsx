"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, GripVertical } from "lucide-react";

/**
 * Eye-catching crimson "View Services" button placed by default across from the
 * Technical Skills heading. Supports free dragging while distinguishing drag vs click.
 */
export function FloatingServicesButton() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const draggedRef = useRef(false);

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.08}
      onDragStart={() => {
        draggedRef.current = true;
      }}
      onDragEnd={() => {
        window.setTimeout(() => {
          draggedRef.current = false;
        }, 80);
      }}
      initial={prefersReducedMotion ? false : { opacity: 0, y: -6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileDrag={{ scale: 1.05, cursor: "grabbing" }}
      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
      className="relative z-30 inline-flex shrink-0 touch-none select-none self-start sm:self-end"
      title="Click to view services · Drag to move"
    >
      <button
        type="button"
        onClick={() => {
          if (draggedRef.current) return;
          router.push("/contact#services");
        }}
        aria-label="View Our Services"
        className="group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-[#ff8970]/45 bg-gradient-to-r from-[#d63e38] via-[#e3523d] to-[#c9342e] py-2.5 pr-4 pl-3 text-xs font-semibold tracking-[0.03em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_28px_-6px_rgba(214,62,56,0.65)] transition-shadow duration-200 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_14px_34px_-6px_rgba(232,92,63,0.85)] active:cursor-grabbing sm:text-[13px]"
      >
        {/* Subtle sweeping sheen on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        <GripVertical className="h-3.5 w-3.5 text-white/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
        <span className="relative">View Our Services</span>
        <ArrowUpRight className="relative h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </motion.div>
  );
}
