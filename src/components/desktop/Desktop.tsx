"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import TopBar from "@/components/desktop/TopBar";
import Dock from "@/components/desktop/Dock";
import DesktopIcons from "@/components/desktop/DesktopIcons";
import WindowManager from "@/components/desktop/WindowManager";
import ActivitiesOverlay from "@/components/desktop/ActivitiesOverlay";
import ContextMenu from "@/components/desktop/ContextMenu";
import { useWindowManager } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/use-mobile";
import { portfolio } from "@/lib/portfolio";

const DEFAULT_WALLPAPER = "/wallpapers/desktop-wallpaper.jpg";

export default function Desktop() {
  const [showActivities, setShowActivities] = useState(false);
  const [wallpaper, setWallpaper] = useState(DEFAULT_WALLPAPER);
  const [contextMenu, setContextMenu] = useState({
    x: 0,
    y: 0,
    show: false,
  });
  const isMobile = useIsMobile();
  const {
    windows,
    activeWindow,
    createWindow,
    closeWindow,
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
    minimizeWindow,
    maximizeWindow,
  } = useWindowManager();

  const hasMaximizedWindows = Array.from(windows.values()).some(
    (w) => w.isMaximized
  );

  useEffect(() => {
    const saved = window.localStorage.getItem("ubuntu-wallpaper");
    // Prefer real desktop wallpaper; ignore stale Unsplash/old defaults
    if (
      saved &&
      (saved.startsWith("/wallpapers/") || saved.startsWith("data:"))
    ) {
      setWallpaper(saved);
    } else {
      setWallpaper(DEFAULT_WALLPAPER);
    }
  }, []);

  const handleWallpaperChange = useCallback((url: string) => {
    setWallpaper(url);
    window.localStorage.setItem("ubuntu-wallpaper", url);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--wallpaper",
      `url("${wallpaper}")`
    );
  }, [wallpaper]);

  useEffect(() => {
    // Welcome windows on first visit
    const seen = window.sessionStorage.getItem("ubuntu-welcome");
    if (!seen) {
      createWindow("about");
      window.setTimeout(() => createWindow("terminal"), 280);
      window.sessionStorage.setItem("ubuntu-welcome", "1");
    }
  }, [createWindow]);

  const handleDesktopRightClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (isMobile) return;
      setContextMenu({ x: e.clientX, y: e.clientY, show: true });
    },
    [isMobile]
  );

  return (
    <div
      className={`fixed inset-0 desktop-wallpaper overflow-hidden ${
        isMobile ? "pb-16" : "pb-16"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/40 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="absolute inset-x-0 top-[26%] text-center pointer-events-none px-4"
      >
        <p className="text-white text-3xl md:text-5xl font-light drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] tracking-tight">
          {portfolio.name}
        </p>
        <p className="mt-2 text-white/85 text-sm md:text-lg drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">
          {portfolio.title} · {portfolio.location}
        </p>
      </motion.div>

      <div
        className="absolute inset-0 z-0"
        onContextMenu={handleDesktopRightClick}
        onClick={() => setContextMenu((c) => ({ ...c, show: false }))}
      />

      <DesktopIcons onOpen={createWindow} />

      <TopBar
        onActivitiesClick={() => setShowActivities(true)}
        onAppClick={createWindow}
      />

      <Dock
        onAppClick={createWindow}
        onShowApps={() => setShowActivities(true)}
        openWindows={windows}
        hasMaximizedWindows={hasMaximizedWindows}
      />

      <WindowManager
        windows={windows}
        activeWindow={activeWindow}
        wallpaper={wallpaper}
        onWallpaperChange={handleWallpaperChange}
        onWindowClose={closeWindow}
        onWindowFocus={focusWindow}
        onWindowMove={updateWindowPosition}
        onWindowResize={updateWindowSize}
        onWindowMinimize={minimizeWindow}
        onWindowMaximize={maximizeWindow}
        onOpenApp={createWindow}
      />

      <ActivitiesOverlay
        show={showActivities}
        onHide={() => setShowActivities(false)}
        onAppClick={createWindow}
      />

      <ContextMenu
        x={contextMenu.x}
        y={contextMenu.y}
        show={contextMenu.show}
        onClose={() => setContextMenu((c) => ({ ...c, show: false }))}
        onAppClick={createWindow}
        onOpenActivities={() => setShowActivities(true)}
      />
    </div>
  );
}
