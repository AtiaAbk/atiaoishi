"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, GripVertical } from "lucide-react";

/**
 * Draggable floating "View Services" action button.
 * Always stays pinned above scrolled content and can be moved freely anywhere
 * on screen. Automatically distinguishes a drag from a click before navigating.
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
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileDrag={{ scale: 1.05, cursor: "grabbing" }}
      className="fixed right-5 bottom-6 z-40 touch-none select-none sm:right-7 sm:bottom-8"
      title="Drag to move · Click to view services"
    >
      <button
        type="button"
        onClick={() => {
          if (draggedRef.current) return;
          router.push("/services");
        }}
        aria-label="View Services"
        className="group inline-flex cursor-grab items-center gap-2 rounded-full border border-portfolio-primary/45 bg-[#16181a]/92 py-2.5 pr-4 pl-2.5 text-xs font-semibold tracking-[0.04em] text-white shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85),0_0_24px_-8px_rgba(214,62,56,0.5)] backdrop-blur-xl transition-colors duration-200 hover:border-portfolio-primary hover:bg-[#1c1f22] active:cursor-grabbing sm:text-[13px]"
      >
        <GripVertical className="h-3.5 w-3.5 text-portfolio-muted/80 transition-colors group-hover:text-portfolio-lavender" />
        <span className="h-2 w-2 rounded-full bg-portfolio-primary animate-pulse-glow" />
        <span>View Services</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-portfolio-lavender transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </motion.div>
  );
}
