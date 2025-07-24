import { useState, useCallback } from "react";

export type WindowType = 'terminal' | 'files' | 'about' | 'browser' | 'settings' | 'editor' | 'system-monitor' | 'task-manager' | 'calculator';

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

const windowTemplates: Record<WindowType, Omit<WindowData, 'id' | 'x' | 'y' | 'zIndex'>> = {
  terminal: {
    type: 'terminal',
    title: 'Terminal',
    width: 700,
    height: 500,
    isMinimized: false,
    isMaximized: false,
  },
  files: {
    type: 'files',
    title: 'Files',
    width: 800,
    height: 600,
    isMinimized: false,
    isMaximized: false,
  },
  about: {
    type: 'about',
    title: 'About Me',
    width: 600,
    height: 700,
    isMinimized: false,
    isMaximized: false,
  },
  browser: {
    type: 'browser',
    title: 'Firefox',
    width: 900,
    height: 700,
    isMinimized: false,
    isMaximized: false,
  },
  settings: {
    type: 'settings',
    title: 'Settings',
    width: 700,
    height: 600,
    isMinimized: false,
    isMaximized: false,
  },
  editor: {
    type: 'editor',
    title: 'Text Editor',
    width: 800,
    height: 600,
    isMinimized: false,
    isMaximized: false,
  },
  'system-monitor': {
    type: 'system-monitor',
    title: 'System Monitor',
    width: 900,
    height: 700,
    isMinimized: false,
    isMaximized: false,
  },
  'task-manager': {
    type: 'task-manager',
    title: 'Task Manager',
    width: 1000,
    height: 700,
    isMinimized: false,
    isMaximized: false,
  },
  calculator: {
    type: 'calculator',
    title: 'Calculator',
    width: 400,
    height: 600,
    isMinimized: false,
    isMaximized: false,
  },
};

export function useWindowManager() {
  const [windows, setWindows] = useState<Map<string, WindowData>>(new Map());
  const [activeWindow, setActiveWindow] = useState<string | null>(null);
  const [nextZIndex, setNextZIndex] = useState(1000);

  const generateWindowId = () => {
    return `window_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const createWindow = useCallback((type: WindowType) => {
    const template = windowTemplates[type];
    if (!template) return;

    const id = generateWindowId();
    const windowCount = windows.size;
    
    const isMobile = window.innerWidth < 768;
    
    const newWindow: WindowData = {
      ...template,
      id,
      x: isMobile ? 0 : 50 + (windowCount * 30),
      y: isMobile ? 0 : 50 + (windowCount * 30),
      width: isMobile ? window.innerWidth : window.innerWidth - 100,
      height: isMobile ? window.innerHeight : window.innerHeight - 100,
      zIndex: nextZIndex,
      isMaximized: isMobile,
    };

    setWindows(prev => new Map(prev).set(id, newWindow));
    setActiveWindow(id);
    setNextZIndex(prev => prev + 1);
  }, [windows.size, nextZIndex]);

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => {
      const newWindows = new Map(prev);
      newWindows.delete(id);
      return newWindows;
    });
    
    if (activeWindow === id) {
      setActiveWindow(null);
    }
  }, [activeWindow]);

  const focusWindow = useCallback((id: string) => {
    const window = windows.get(id);
    if (!window) return;

    setWindows(prev => {
      const newWindows = new Map(prev);
      newWindows.set(id, { ...window, zIndex: nextZIndex });
      return newWindows;
    });
    
    setActiveWindow(id);
    setNextZIndex(prev => prev + 1);
  }, [windows, nextZIndex]);

  const updateWindowPosition = useCallback((id: string, x: number, y: number) => {
    setWindows(prev => {
      const window = prev.get(id);
      if (!window) return prev;
      
      const newWindows = new Map(prev);
      newWindows.set(id, { ...window, x, y });
      return newWindows;
    });
  }, []);

  const updateWindowSize = useCallback((id: string, width: number, height: number) => {
    setWindows(prev => {
      const window = prev.get(id);
      if (!window) return prev;
      
      const newWindows = new Map(prev);
      newWindows.set(id, { ...window, width, height });
      return newWindows;
    });
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev => {
      const window = prev.get(id);
      if (!window) return prev;
      
      const newWindows = new Map(prev);
      newWindows.set(id, { ...window, isMinimized: true });
      return newWindows;
    });
  }, []);

  const maximizeWindow = useCallback((id: string) => {
    setWindows(prev => {
      const window = prev.get(id);
      if (!window) return prev;
      
      const newWindows = new Map(prev);
      if (window.isMaximized) {
        // Restore to original size
        newWindows.set(id, { 
          ...window, 
          isMaximized: false,
          x: 100,
          y: 60,
          width: windowTemplates[window.type].width,
          height: windowTemplates[window.type].height
        });
      } else {
        // Maximize to full screen (minus top bar and dock)
        newWindows.set(id, { 
          ...window, 
          isMaximized: true,
          x: 0,
          y: 40,
          width: globalThis.innerWidth || 1200,
          height: (globalThis.innerHeight || 800) - 120
        });
      }
      return newWindows;
    });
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
