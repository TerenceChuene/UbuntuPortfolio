"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Square, X } from "lucide-react";
import type { WindowData } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/use-mobile";
import { APP_ICONS } from "@/lib/apps";
import { cn } from "@/lib/utils";
import Terminal from "@/components/apps/Terminal";
import Files from "@/components/apps/Files";
import About from "@/components/apps/About";
import Projects from "@/components/apps/Projects";
import SystemMonitor from "@/components/apps/SystemMonitor";
import Settings from "@/components/apps/Settings";
import Calculator from "@/components/apps/Calculator";
import type { WindowType } from "@/hooks/useWindowManager";

interface WindowManagerProps {
  windows: Map<string, WindowData>;
  activeWindow: string | null;
  wallpaper: string;
  onWallpaperChange: (url: string) => void;
  onWindowClose: (id: string) => void;
  onWindowFocus: (id: string) => void;
  onWindowMove: (id: string, x: number, y: number) => void;
  onWindowResize: (id: string, width: number, height: number) => void;
  onWindowMinimize: (id: string) => void;
  onWindowMaximize: (id: string) => void;
  onOpenApp: (type: WindowType) => void;
}

function AppContent({
  type,
  onOpenApp,
  wallpaper,
  onWallpaperChange,
}: {
  type: WindowType;
  onOpenApp: (type: WindowType) => void;
  wallpaper: string;
  onWallpaperChange: (url: string) => void;
}) {
  switch (type) {
    case "terminal":
      return <Terminal onOpenApp={onOpenApp} />;
    case "files":
      return <Files />;
    case "about":
      return <About />;
    case "projects":
      return <Projects />;
    case "system-monitor":
      return <SystemMonitor />;
    case "settings":
      return (
        <Settings
          wallpaper={wallpaper}
          onWallpaperChange={onWallpaperChange}
        />
      );
    case "calculator":
      return <Calculator />;
    default:
      return null;
  }
}

export default function WindowManager({
  windows,
  activeWindow,
  wallpaper,
  onWallpaperChange,
  onWindowClose,
  onWindowFocus,
  onWindowMove,
  onWindowResize,
  onWindowMinimize,
  onWindowMaximize,
  onOpenApp,
}: WindowManagerProps) {
  const isMobile = useIsMobile();
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const resizeRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);
  const [, setTick] = useState(0);

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      if (dragRef.current) {
        const { id, startX, startY, origX, origY } = dragRef.current;
        onWindowMove(id, origX + (e.clientX - startX), Math.max(28, origY + (e.clientY - startY)));
      }
      if (resizeRef.current) {
        const { id, startX, startY, origW, origH } = resizeRef.current;
        onWindowResize(
          id,
          origW + (e.clientX - startX),
          origH + (e.clientY - startY)
        );
      }
    },
    [onWindowMove, onWindowResize]
  );

  const onPointerUp = useCallback(() => {
    dragRef.current = null;
    resizeRef.current = null;
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    setTick((t) => t + 1);
  }, [onPointerMove]);

  const startDrag = (e: React.PointerEvent, win: WindowData) => {
    if (isMobile || win.isMaximized) return;
    e.preventDefault();
    onWindowFocus(win.id);
    dragRef.current = {
      id: win.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const startResize = (e: React.PointerEvent, win: WindowData) => {
    if (isMobile || win.isMaximized) return;
    e.preventDefault();
    e.stopPropagation();
    onWindowFocus(win.id);
    resizeRef.current = {
      id: win.id,
      startX: e.clientX,
      startY: e.clientY,
      origW: win.width,
      origH: win.height,
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const visible = Array.from(windows.values()).filter((w) => !w.isMinimized);

  return (
    <AnimatePresence>
      {visible.map((win) => {
        const active = activeWindow === win.id;
        const left = isMobile ? 8 : win.isMaximized ? 0 : win.x;
        const top = isMobile ? 36 : win.isMaximized ? 32 : win.y;
        const width = isMobile
          ? "calc(100vw - 16px)"
          : win.isMaximized
            ? "100vw"
            : win.width;
        const height = isMobile
          ? "calc(100vh - 88px)"
          : win.isMaximized
            ? "calc(100vh - 28px)"
            : win.height;

        return (
          <motion.div
            key={win.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            className={cn(
              "fixed flex flex-col overflow-hidden shadow-window border border-black/50",
              win.isMaximized || isMobile ? "rounded-none" : "rounded-xl"
            )}
            style={{
              left,
              top,
              width,
              height,
              zIndex: win.zIndex,
            }}
            onMouseDown={() => onWindowFocus(win.id)}
          >
            <div
              className={cn(
                "flex items-center justify-between h-9 px-3 cursor-default shrink-0",
                active
                  ? "bg-[#2d2d2d] text-white"
                  : "bg-[#252525] text-white/65"
              )}
              onPointerDown={(e) => startDrag(e, win)}
              onDoubleClick={() => !isMobile && onWindowMaximize(win.id)}
            >
              <div className="flex items-center gap-2 min-w-[72px]">
                <button
                  type="button"
                  className="w-3.5 h-3.5 rounded-full bg-[#E95420] hover:brightness-110 flex items-center justify-center group"
                  onClick={(e) => {
                    e.stopPropagation();
                    onWindowClose(win.id);
                  }}
                  aria-label="Close"
                >
                  <X size={8} className="opacity-0 group-hover:opacity-100 text-black" />
                </button>
                {!isMobile && (
                  <>
                    <button
                      type="button"
                      className="w-3.5 h-3.5 rounded-full bg-[#E9B825] hover:brightness-110 flex items-center justify-center group"
                      onClick={(e) => {
                        e.stopPropagation();
                        onWindowMinimize(win.id);
                      }}
                      aria-label="Minimize"
                    >
                      <Minus
                        size={8}
                        className="opacity-0 group-hover:opacity-100 text-black"
                      />
                    </button>
                    <button
                      type="button"
                      className="w-3.5 h-3.5 rounded-full bg-[#2EC74B] hover:brightness-110 flex items-center justify-center group"
                      onClick={(e) => {
                        e.stopPropagation();
                        onWindowMaximize(win.id);
                      }}
                      aria-label="Maximize"
                    >
                      <Square
                        size={7}
                        className="opacity-0 group-hover:opacity-100 text-black"
                      />
                    </button>
                  </>
                )}
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 text-sm font-medium pointer-events-none">
                <Image
                  src={APP_ICONS[win.type]}
                  alt=""
                  width={16}
                  height={16}
                  className="object-contain"
                />
                {win.title}
              </div>
              <div className="w-[72px]" />
            </div>

            <div className="flex-1 min-h-0 bg-[#fafafa] text-gray-900 overflow-hidden">
              <AppContent
                type={win.type}
                onOpenApp={onOpenApp}
                wallpaper={wallpaper}
                onWallpaperChange={onWallpaperChange}
              />
            </div>

            {!isMobile && !win.isMaximized && (
              <div
                className="absolute right-0 bottom-0 w-4 h-4 cursor-se-resize"
                onPointerDown={(e) => startResize(e, win)}
              />
            )}
          </motion.div>
        );
      })}
    </AnimatePresence>
  );
}
