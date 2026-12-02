"use client";

import { useCallback, useState } from "react";

export type WindowType =
  | "terminal"
  | "files"
  | "about"
  | "projects"
  | "settings"
  | "system-monitor"
  | "calculator";

export interface WindowData {
  id: string;
  type: WindowType;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
}

const templates: Record<
  WindowType,
  Omit<WindowData, "id" | "x" | "y" | "zIndex">
> = {
  terminal: {
    type: "terminal",
    title: "Terminal",
    width: 720,
    height: 480,
    isMinimized: false,
    isMaximized: false,
  },
  files: {
    type: "files",
    title: "Files",
    width: 820,
    height: 560,
    isMinimized: false,
    isMaximized: false,
  },
  about: {
    type: "about",
    title: "About Me",
    width: 640,
    height: 700,
    isMinimized: false,
    isMaximized: false,
  },
  projects: {
    type: "projects",
    title: "Projects",
    width: 780,
    height: 560,
    isMinimized: false,
    isMaximized: false,
  },
  settings: {
    type: "settings",
    title: "Settings",
    width: 700,
    height: 520,
    isMinimized: false,
    isMaximized: false,
  },
  "system-monitor": {
    type: "system-monitor",
    title: "System Monitor",
    width: 860,
    height: 560,
    isMinimized: false,
    isMaximized: false,
  },
  calculator: {
    type: "calculator",
    title: "Calculator",
    width: 320,
    height: 460,
    isMinimized: false,
    isMaximized: false,
  },
};

let zCounter = 10;
let idCounter = 0;

export function useWindowManager() {
  const [windows, setWindows] = useState<Map<string, WindowData>>(new Map());
  const [activeWindow, setActiveWindow] = useState<string | null>(null);

  const createWindow = useCallback((type: WindowType) => {
    const template = templates[type];
    if (!template) return;

    setWindows((prev) => {
      const existing = Array.from(prev.values()).find(
        (w) => w.type === type && w.isMinimized
      );
      if (existing) {
        const next = new Map(prev);
        next.set(existing.id, {
          ...existing,
          isMinimized: false,
          zIndex: ++zCounter,
        });
        setActiveWindow(existing.id);
        return next;
      }

      const focused = Array.from(prev.values()).find(
        (w) => w.type === type && !w.isMinimized
      );
      if (focused) {
        const next = new Map(prev);
        next.set(focused.id, { ...focused, zIndex: ++zCounter });
        setActiveWindow(focused.id);
        return next;
      }

      const id = `${type}-${++idCounter}`;
      const offset = (idCounter % 6) * 28;
      const width = Math.min(template.width, window.innerWidth - 40);
      const height = Math.min(template.height, window.innerHeight - 80);
      const x = Math.max(40, Math.min(80 + offset, window.innerWidth - width - 20));
      const y = Math.max(36, Math.min(48 + offset, window.innerHeight - height - 20));

      const next = new Map(prev);
      next.set(id, {
        ...template,
        id,
        x,
        y,
        width,
        height,
        zIndex: ++zCounter,
      });
      setActiveWindow(id);
      return next;
    });
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
    setActiveWindow((current) => (current === id ? null : current));
  }, []);

  const focusWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const win = prev.get(id);
      if (!win) return prev;
      const next = new Map(prev);
      next.set(id, { ...win, zIndex: ++zCounter, isMinimized: false });
      return next;
    });
    setActiveWindow(id);
  }, []);

  const updateWindowPosition = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) => {
      const win = prev.get(id);
      if (!win || win.isMaximized) return prev;
      const next = new Map(prev);
      next.set(id, { ...win, x, y });
      return next;
    });
  }, []);

  const updateWindowSize = useCallback(
    (id: string, width: number, height: number) => {
      setWindows((prev) => {
        const win = prev.get(id);
        if (!win || win.isMaximized) return prev;
        const next = new Map(prev);
        next.set(id, {
          ...win,
          width: Math.max(280, width),
          height: Math.max(200, height),
        });
        return next;
      });
    },
    []
  );

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const win = prev.get(id);
      if (!win) return prev;
      const next = new Map(prev);
      next.set(id, { ...win, isMinimized: true });
      return next;
    });
    setActiveWindow((current) => (current === id ? null : current));
  }, []);

  const maximizeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const win = prev.get(id);
      if (!win) return prev;
      const next = new Map(prev);
      next.set(id, { ...win, isMaximized: !win.isMaximized, isMinimized: false });
      return next;
    });
    setActiveWindow(id);
  }, []);

  return {
    windows,
    activeWindow,
    createWindow,
    closeWindow,
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
    minimizeWindow,
    maximizeWindow,
  };
}
