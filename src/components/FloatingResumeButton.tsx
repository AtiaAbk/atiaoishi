"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

const STORAGE_KEY = "atia_floating_resume_pos_v3";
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

function getDefaultGapPos(): { x: number; y: number } {
  const nameEl = document.querySelector<HTMLElement>(".hero-display-name");
  if (nameEl && nameEl.firstChild && nameEl.firstChild.nodeType === Node.TEXT_NODE) {
    const text = nameEl.firstChild.textContent || "";
    const spaceIdx = text.indexOf(" ");
    if (spaceIdx >= 0) {
      const range = document.createRange();
      range.setStart(nameEl.firstChild, spaceIdx);
      range.setEnd(nameEl.firstChild, spaceIdx + 1);
      const sp = range.getBoundingClientRect();
      const nameRect = nameEl.getBoundingClientRect();
      if (sp.width > 0 && nameRect.height > 0) {
        const cx = sp.left + sp.width * 0.52;
        const cy = nameRect.bottom - Math.max(20, nameRect.height * 0.16);
        return clampPos(cx - BTN_SIZE / 2, cy - BTN_SIZE / 2);
      }
    }
  }
  return clampPos(
    window.innerWidth - BTN_SIZE - 24,
    window.innerHeight - BTN_SIZE - 24
  );
}

export function FloatingResumeButton() {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/" || pathname === "";

  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number>(1280);
  const hasCustomPosRef = useRef(false);

  const wasDraggedRef = useRef(false);
  const dragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPosX: number;
    startPosY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    if (!isHome) return;
    setViewportWidth(window.innerWidth);

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { x?: unknown; y?: unknown };
        if (typeof parsed.x === "number" && typeof parsed.y === "number") {
          hasCustomPosRef.current = true;
          setPos(clampPos(parsed.x, parsed.y));
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    const updateDefault = () => {
      if (!hasCustomPosRef.current) {
        setPos(getDefaultGapPos());
      }
    };

    updateDefault();
    const raf = window.requestAnimationFrame(updateDefault);
    const t1 = window.setTimeout(updateDefault, 350);
    const t2 = window.setTimeout(updateDefault, 750);
    document.fonts?.ready.then(updateDefault).catch(() => {});

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isHome]);

  useEffect(() => {
    const onResize = () => {
      setViewportWidth(window.innerWidth);
      if (hasCustomPosRef.current) {
        setPos((prev) => (prev ? clampPos(prev.x, prev.y) : prev));
      } else if (isHome) {
        setPos(getDefaultGapPos());
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [isHome]);

  if (!isHome) {
    return null;
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    wasDraggedRef.current = false;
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

    if (!st.moved && Math.hypot(dx, dy) > 6) {
      st.moved = true;
      wasDraggedRef.current = true;
      setDragging(true);
    }

    if (st.moved) {
      const next = clampPos(st.startPosX + dx, st.startPosY + dy);
      setPos(next);
    }
  };

  const finishPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (st.moved) {
      hasCustomPosRef.current = true;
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
    }
  };

  const handleClick = () => {
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }

    const downloadLink = document.createElement("a");
    downloadLink.href = PROFILE_DATA.resumeUrl;
    downloadLink.download = "Atia_Sanjida_Resume.pdf";
    downloadLink.style.display = "none";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    window.open("/resume", "_blank", "noopener,noreferrer");
  };

  const tooltipOnLeft = pos ? pos.x > viewportWidth / 2 : false;

  return (
    <button
      type="button"
      draggable={false}
      aria-label="Download & View Resume"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      onClick={handleClick}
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
              left: "37.8vw",
              bottom: "24px",
              width: `${BTN_SIZE}px`,
              height: `${BTN_SIZE}px`,
              minWidth: `${BTN_SIZE}px`,
              minHeight: `${BTN_SIZE}px`,
            }
      }
      className={`group fixed z-[60] flex touch-none select-none items-center justify-center rounded-full border transition-[background-color,border-color,color,box-shadow,transform] duration-200 focus-visible:outline-none ${
        dragging
          ? "scale-110 cursor-grabbing border-[#ea584c] bg-[#d63e38]/90 text-white shadow-[0_0_18px_rgba(234,88,76,0.6)]"
          : "cursor-grab border-white/25 bg-transparent text-white/55 hover:scale-110 hover:border-[#ea584c] hover:bg-[#d63e38]/90 hover:text-white hover:shadow-[0_0_18px_rgba(234,88,76,0.6)]"
      }`}
    >
      <Download className="pointer-events-none h-3.5 w-3.5" />

      {!dragging && (
        <span
          role="tooltip"
          className={`pointer-events-none absolute top-1/2 z-50 flex -translate-y-1/2 items-center whitespace-nowrap rounded-md border border-white/25 bg-transparent px-2.5 py-1 text-[11.5px] font-medium tracking-[0.01em] text-white opacity-0 backdrop-blur-[2px] [text-shadow:0_1px_6px_rgba(0,0,0,0.9)] transition-all duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 ${
            tooltipOnLeft
              ? "right-full mr-2.5 translate-x-1 group-hover:translate-x-0 group-focus-visible:translate-x-0"
              : "left-full ml-2.5 -translate-x-1 group-hover:translate-x-0 group-focus-visible:translate-x-0"
          }`}
        >
          Download &amp; View Resume
        </span>
      )}
    </button>
  );
}
