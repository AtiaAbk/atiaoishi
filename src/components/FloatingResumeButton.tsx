"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

const STORAGE_KEY = "atia_floating_resume_pos_v1";
const BTN_SIZE = 32;
const EDGE_GAP = 8;

function clampPos(x: number, y: number): { x: number; y: number } {
  if (typeof window === "undefined") return { x, y };
  const maxX = Math.max(EDGE_GAP, window.innerWidth - BTN_SIZE - EDGE_GAP);
  const maxY = Math.max(EDGE_GAP, window.innerHeight - BTN_SIZE - EDGE_GAP);
  return {
    x: Math.min(Math.max(EDGE_GAP, x), maxX),
    y: Math.min(Math.max(EDGE_GAP, y), maxY),
  };
}

export function FloatingResumeButton() {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/" || pathname === "";

  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const dragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPosX: number;
    startPosY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { x?: unknown; y?: unknown };
        if (typeof parsed.x === "number" && typeof parsed.y === "number") {
          setPos(clampPos(parsed.x, parsed.y));
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }
    setPos(
      clampPos(
        window.innerWidth - BTN_SIZE - 24,
        window.innerHeight - BTN_SIZE - 24
      )
    );
  }, []);

  useEffect(() => {
    const onResize = () => {
      setPos((prev) => (prev ? clampPos(prev.x, prev.y) : prev));
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!isHome) {
    return null;
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    const rect = e.currentTarget.getBoundingClientRect();
    const startX = pos ? pos.x : rect.left;
    const startY = pos ? pos.y : rect.top;

    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPosX: startX,
      startPosY: startY,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.startClientX;
    const dy = e.clientY - st.startClientY;

    if (!st.moved && Math.hypot(dx, dy) > 4) {
      st.moved = true;
      setDragging(true);
    }

    if (st.moved) {
      const next = clampPos(st.startPosX + dx, st.startPosY + dy);
      setPos(next);
    }
  };

  const finishPointer = (e: React.PointerEvent<HTMLButtonElement>, cancelled: boolean) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (st.moved) {
      const finalPos = clampPos(
        st.startPosX + (e.clientX - st.startClientX),
        st.startPosY + (e.clientY - st.startClientY)
      );
      setPos(finalPos);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(finalPos));
      } catch {
        // Ignore storage errors
      }
      return;
    }

    if (!cancelled) {
      const link = document.createElement("a");
      link.href = PROFILE_DATA.resumeUrl;
      link.download = "Atia_Sanjida_Resume.pdf";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <button
      type="button"
      draggable={false}
      aria-label="Download Resume"
      title="Download Resume (drag to move)"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishPointer(e, false)}
      onPointerCancel={(e) => finishPointer(e, true)}
      style={
        pos
          ? {
              left: `${pos.x}px`,
              top: `${pos.y}px`,
              width: `${BTN_SIZE}px`,
              height: `${BTN_SIZE}px`,
              minWidth: `${BTN_SIZE}px`,
              minHeight: `${BTN_SIZE}px`,
            }
          : {
              right: "24px",
              bottom: "24px",
              width: `${BTN_SIZE}px`,
              height: `${BTN_SIZE}px`,
              minWidth: `${BTN_SIZE}px`,
              minHeight: `${BTN_SIZE}px`,
            }
      }
      className={`fixed z-[60] flex touch-none select-none items-center justify-center rounded-full border transition-[opacity,background-color,border-color,color,box-shadow,transform] duration-200 focus-visible:opacity-100 focus-visible:outline-none ${
        dragging
          ? "scale-110 cursor-grabbing border-[#ea584c] bg-[#d63e38]/90 text-white opacity-100 shadow-[0_0_18px_rgba(234,88,76,0.6)]"
          : "cursor-grab border-white/15 bg-transparent text-white/35 opacity-35 hover:scale-110 hover:border-[#ea584c] hover:bg-[#d63e38]/90 hover:text-white hover:opacity-100 hover:shadow-[0_0_18px_rgba(234,88,76,0.6)]"
      }`}
    >
      <Download className="pointer-events-none h-3.5 w-3.5" />
    </button>
  );
}
