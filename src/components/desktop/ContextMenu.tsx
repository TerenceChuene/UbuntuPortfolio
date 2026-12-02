"use client";

import { useEffect } from "react";
import type { WindowType } from "@/hooks/useWindowManager";

interface ContextMenuProps {
  x: number;
  y: number;
  show: boolean;
  onClose: () => void;
  onAppClick: (type: WindowType) => void;
  onOpenActivities: () => void;
}

const items: { label: string; action: "activities" | WindowType }[] = [
  { label: "Open Terminal", action: "terminal" },
  { label: "Open Files", action: "files" },
  { label: "About Me", action: "about" },
  { label: "Projects", action: "projects" },
  { label: "Show Applications", action: "activities" },
];

export default function ContextMenu({
  x,
  y,
  show,
  onClose,
  onAppClick,
  onOpenActivities,
}: ContextMenuProps) {
  useEffect(() => {
    if (!show) return;
    const close = () => onClose();
    window.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [show, onClose]);

  if (!show) return null;

  const left = Math.min(x, window.innerWidth - 200);
  const top = Math.min(y, window.innerHeight - 220);

  return (
    <div
      className="fixed z-[70] min-w-[180px] rounded-lg bg-[#2b2b2b] border border-white/10 shadow-xl py-1 text-sm text-white overflow-hidden"
      style={{ left, top }}
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          className="w-full text-left px-4 py-2 hover:bg-ubuntu-orange/90 transition-colors"
          onClick={() => {
            if (item.action === "activities") onOpenActivities();
            else onAppClick(item.action);
            onClose();
          }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
