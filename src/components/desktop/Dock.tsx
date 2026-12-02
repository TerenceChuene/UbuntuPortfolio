"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { WindowData, WindowType } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/use-mobile";
import { DOCK_APPS } from "@/lib/apps";
import { cn } from "@/lib/utils";

interface DockProps {
  onAppClick: (type: WindowType) => void;
  onShowApps: () => void;
  openWindows: Map<string, WindowData>;
  hasMaximizedWindows: boolean;
}

export default function Dock({
  onAppClick,
  onShowApps,
  openWindows,
  hasMaximizedWindows,
}: DockProps) {
  const isMobile = useIsMobile();
  const apps = isMobile ? DOCK_APPS.slice(0, 6) : DOCK_APPS;

  const isOpen = (type: WindowType | null) => {
    if (!type) return false;
    return Array.from(openWindows.values()).some(
      (w) => w.type === type && !w.isMinimized
    );
  };

  return (
    <div className="fixed bottom-3 inset-x-0 z-40 flex justify-center pointer-events-none">
      <motion.nav
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn(
          "pointer-events-auto flex flex-row items-end gap-1 px-2 py-1.5",
          "bg-[#1c1c1c]/88 backdrop-blur-xl border border-white/10 shadow-dock rounded-2xl",
          hasMaximizedWindows && !isMobile && "opacity-90 hover:opacity-100"
        )}
        aria-label="Application dock"
      >
        {apps.map((app, index) => (
          <div key={app.id} className="flex items-end">
            {index === 1 && (
              <div className="w-px h-10 mx-1 mb-1 bg-white/15 self-center" />
            )}
            <button
              type="button"
              title={app.label}
              onClick={() => {
                if (app.type) onAppClick(app.type);
                else onShowApps();
              }}
              className="dock-item group relative flex flex-col items-center px-0.5"
            >
              <span
                className={cn(
                  "relative flex items-center justify-center transition-transform duration-150",
                  "group-hover:-translate-y-1 group-hover:scale-110",
                  isMobile ? "w-11 h-11" : "w-12 h-12"
                )}
              >
                <Image
                  src={app.icon}
                  alt={app.label}
                  width={isMobile ? 44 : 48}
                  height={isMobile ? 44 : 48}
                  className="object-contain drop-shadow-lg pointer-events-none"
                  draggable={false}
                  priority
                  unoptimized={app.icon.endsWith(".svg")}
                />
              </span>
              {isOpen(app.type) && (
                <span className="absolute -bottom-0.5 w-1.5 h-1.5 rounded-full bg-white/90" />
              )}
            </button>
          </div>
        ))}
      </motion.nav>
    </div>
  );
}
