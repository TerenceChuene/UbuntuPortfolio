import { useState, useCallback } from "react";
import TopBar from "@/components/desktop/TopBar";
import Dock from "@/components/desktop/Dock";
import WindowManager from "@/components/desktop/WindowManager";
import ActivitiesOverlay from "@/components/desktop/ActivitiesOverlay";
import ContextMenu from "@/components/desktop/ContextMenu";
import { useWindowManager } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Desktop() {
  const [showActivities, setShowActivities] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; show: boolean }>({
    x: 0,
    y: 0,
    show: false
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
    maximizeWindow
  } = useWindowManager();

  // Check if any windows are maximized
  const hasMaximizedWindows = Array.from(windows.values()).some(window => window.isMaximized);

  const handleDesktopRightClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      show: true
    });
  }, []);

  const handleDesktopClick = useCallback(() => {
    setContextMenu(prev => ({ ...prev, show: false }));
  }, []);

  const toggleActivities = useCallback(() => {
    setShowActivities(prev => !prev);
  }, []);

  return (
    <div className={`fixed inset-0 bg-cover bg-center bg-no-repeat overflow-hidden ${
      isMobile ? 'pb-20' : ''
    }`}
         style={{
           backgroundImage: `url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
         }}>
      
      {/* Desktop click area */}
      <div 
        className="absolute inset-0 z-0"
        onContextMenu={!isMobile ? handleDesktopRightClick : undefined}
        onClick={handleDesktopClick}
      />

      {/* Top Bar */}
      <TopBar onActivitiesClick={toggleActivities} onAppClick={createWindow} />

      {/* Dock */}
      <Dock 
        onAppClick={createWindow}
        openWindows={windows}
        hasMaximizedWindows={hasMaximizedWindows}
      />

      {/* Window Manager */}
      <WindowManager
        windows={windows}
        activeWindow={activeWindow}
        onWindowClose={closeWindow}
        onWindowFocus={focusWindow}
        onWindowMove={updateWindowPosition}
        onWindowResize={updateWindowSize}
        onWindowMinimize={minimizeWindow}
        onWindowMaximize={maximizeWindow}
      />

      {/* Activities Overview */}
      <ActivitiesOverlay
        show={showActivities}
        onHide={() => setShowActivities(false)}
        onAppClick={(appType) => {
          createWindow(appType);
          setShowActivities(false);
        }}
      />

      {/* Context Menu */}
      <ContextMenu
        x={contextMenu.x}
        y={contextMenu.y}
        show={contextMenu.show}
        onHide={() => setContextMenu(prev => ({ ...prev, show: false }))}
        onMenuClick={(action) => {
          if (action === 'terminal') {
            createWindow('terminal');
          } else if (action === 'settings') {
            createWindow('settings');
          }
          setContextMenu(prev => ({ ...prev, show: false }));
        }}
      />
    </div>
  );
}
