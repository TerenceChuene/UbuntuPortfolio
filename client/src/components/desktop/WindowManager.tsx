import React, { useCallback, useRef, useState } from "react";
import { Minus, Square, X } from "lucide-react";
import Terminal from "@/components/applications/Terminal";
import FileManager from "@/components/applications/FileManager";
import AboutMe from "@/components/applications/AboutMe";
import { WindowData } from "@/hooks/useWindowManager";

interface WindowManagerProps {
  windows: Map<string, WindowData>;
  activeWindow: string | null;
  onWindowClose: (id: string) => void;
  onWindowFocus: (id: string) => void;
  onWindowMove: (id: string, x: number, y: number) => void;
  onWindowResize: (id: string, width: number, height: number) => void;
}

export default function WindowManager({
  windows,
  activeWindow,
  onWindowClose,
  onWindowFocus,
  onWindowMove,
  onWindowResize
}: WindowManagerProps) {
  const [dragState, setDragState] = useState<{
    windowId: string | null;
    isDragging: boolean;
    offset: { x: number; y: number };
  }>({
    windowId: null,
    isDragging: false,
    offset: { x: 0, y: 0 }
  });

  const windowRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const handleMouseDown = useCallback((e: React.MouseEvent, windowId: string) => {
    if ((e.target as HTMLElement).closest('.window-controls')) return;
    
    const windowEl = windowRefs.current.get(windowId);
    if (!windowEl) return;

    const rect = windowEl.getBoundingClientRect();
    setDragState({
      windowId,
      isDragging: true,
      offset: {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    });

    onWindowFocus(windowId);
  }, [onWindowFocus]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragState.isDragging || !dragState.windowId) return;

    const x = e.clientX - dragState.offset.x;
    const y = Math.max(40, e.clientY - dragState.offset.y); // Ensure window stays below top bar

    onWindowMove(dragState.windowId, x, y);
  }, [dragState, onWindowMove]);

  const handleMouseUp = useCallback(() => {
    setDragState({
      windowId: null,
      isDragging: false,
      offset: { x: 0, y: 0 }
    });
  }, []);

  // Add global mouse event listeners
  React.useEffect(() => {
    if (dragState.isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [dragState.isDragging, handleMouseMove, handleMouseUp]);

  const renderWindowContent = (window: WindowData) => {
    switch (window.type) {
      case 'terminal':
        return <Terminal />;
      case 'files':
        return <FileManager />;
      case 'about':
        return <AboutMe />;
      default:
        return (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-2">🚧</div>
              <div>Coming Soon</div>
            </div>
          </div>
        );
    }
  };

  const getWindowIcon = (type: string) => {
    switch (type) {
      case 'terminal':
        return '⚫';
      case 'files':
        return '📁';
      case 'about':
        return '👤';
      case 'browser':
        return '🌐';
      case 'settings':
        return '⚙️';
      case 'editor':
        return '📝';
      default:
        return '◾';
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {Array.from(windows.entries()).map(([id, window]) => (
        <div
          key={id}
          ref={(el) => {
            if (el) {
              windowRefs.current.set(id, el);
            } else {
              windowRefs.current.delete(id);
            }
          }}
          className="absolute bg-white rounded-lg window-shadow pointer-events-auto"
          style={{
            left: window.x,
            top: window.y,
            width: window.width,
            height: window.height,
            zIndex: activeWindow === id ? 1001 : 1000
          }}
          onClick={() => onWindowFocus(id)}
        >
          {/* Window Header */}
          <div
            className="window-header bg-gray-50 border-b rounded-t-lg px-4 py-2 flex items-center justify-between cursor-move select-none"
            onMouseDown={(e) => handleMouseDown(e, id)}
          >
            <div className="flex items-center space-x-2">
              <span className="text-sm">{getWindowIcon(window.type)}</span>
              <span className="font-medium text-sm">{window.title}</span>
            </div>
            <div className="window-controls flex items-center space-x-1">
              <button className="w-3 h-3 bg-yellow-400 rounded-full hover:bg-yellow-500 transition-colors">
                <Minus size={8} className="mx-auto opacity-0 hover:opacity-100" />
              </button>
              <button className="w-3 h-3 bg-green-400 rounded-full hover:bg-green-500 transition-colors">
                <Square size={6} className="mx-auto opacity-0 hover:opacity-100" />
              </button>
              <button 
                onClick={() => onWindowClose(id)}
                className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
              >
                <X size={8} className="mx-auto opacity-0 hover:opacity-100 text-white" />
              </button>
            </div>
          </div>

          {/* Window Content */}
          <div className="window-content flex flex-col" style={{ height: 'calc(100% - 40px)' }}>
            {renderWindowContent(window)}
          </div>
        </div>
      ))}
    </div>
  );
}
