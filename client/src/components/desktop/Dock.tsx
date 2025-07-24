import { useState, useEffect } from "react";
import { Terminal, Folder, Chrome, Settings, FileText, User, Grid3X3, Activity, Calculator, Zap } from "lucide-react";
import { WindowType } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/use-mobile";

interface DockProps {
  onAppClick: (appType: WindowType) => void;
  openWindows: Map<string, any>;
  hasMaximizedWindows: boolean;
}

const dockApps = [
  { id: 'show-apps', icon: Grid3X3, label: 'Show Applications', type: null, color: 'text-orange-500' },
  { id: 'terminal', icon: Terminal, label: 'Terminal', type: 'terminal' as WindowType, color: 'text-white' },
  { id: 'files', icon: Folder, label: 'Files', type: 'files' as WindowType, color: 'text-white' },
  { id: 'firefox', icon: Chrome, label: 'Firefox', type: 'browser' as WindowType, color: 'text-white' },
  { id: 'system-monitor', icon: Activity, label: 'System Monitor', type: 'system-monitor' as WindowType, color: 'text-green-400' },
  { id: 'task-manager', icon: Zap, label: 'Task Manager', type: 'task-manager' as WindowType, color: 'text-blue-400' },
  { id: 'calculator', icon: Calculator, label: 'Calculator', type: 'calculator' as WindowType, color: 'text-yellow-400' },
  { id: 'settings', icon: Settings, label: 'Settings', type: 'settings' as WindowType, color: 'text-white' },
  { id: 'editor', icon: FileText, label: 'Text Editor', type: 'editor' as WindowType, color: 'text-white' },
  { id: 'about', icon: User, label: 'About Me', type: 'about' as WindowType, color: 'text-white' },
];

export default function Dock({ onAppClick, openWindows, hasMaximizedWindows }: DockProps) {
  const isMobile = useIsMobile();
  const [isHovered, setIsHovered] = useState(false);
  const [forceShow, setForceShow] = useState(false);
  
  const hasOpenWindow = (appType: WindowType | null) => {
    if (!appType) return false;
    return Array.from(openWindows.values()).some(window => window.type === appType);
  };

  // Show fewer apps on mobile
  const displayApps = isMobile ? dockApps.slice(0, 6) : dockApps;

  // Auto-hide logic: hide when maximized windows exist and not hovered
  const shouldHide = hasMaximizedWindows && !isHovered && !forceShow && !isMobile;

  useEffect(() => {
    if (!hasMaximizedWindows) {
      setForceShow(false);
    }
  }, [hasMaximizedWindows]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (hasMaximizedWindows) {
      setForceShow(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Keep showing briefly after mouse leaves
    setTimeout(() => {
      if (!isHovered) {
        setForceShow(false);
      }
    }, 500);
  };

  return (
    <>
      {/* Hover area for dock reveal */}
      {!isMobile && hasMaximizedWindows && (
        <div 
          className="dock-hover-area"
          onMouseEnter={handleMouseEnter}
        />
      )}
      
      <div 
        className={`fixed bg-black/90 backdrop-blur-sm rounded-xl dock-shadow z-40 transition-all duration-300 ${
          isMobile 
            ? 'bottom-1 left-1/2 transform -translate-x-1/2 flex-row p-1' 
            : `left-2 top-1/2 transform -translate-y-1/2 flex-col p-2 ${
                shouldHide ? '-translate-x-16 opacity-30' : 'translate-x-0 opacity-100'
              }`
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
      <div className={`flex ${isMobile ? 'flex-row space-x-1' : 'flex-col space-y-1.5'}`}>
        {displayApps.map((app) => {
          const Icon = app.icon;
          const hasIndicator = hasOpenWindow(app.type);
          
          return (
            <button
              key={app.id}
              onClick={() => app.type && onAppClick(app.type)}
              className={`dock-item relative ${
                isMobile ? 'w-10 h-10' : 'w-11 h-11'
              } rounded-lg flex items-center justify-center ${app.color} hover:text-gray-300 hover:bg-white/10 transition-all duration-200 ${isMobile ? 'active:scale-95' : 'hover:scale-110'}`}
              title={app.label}
            >
              <Icon size={isMobile ? 16 : 18} />
              {hasIndicator && <div className="dock-indicator" />}
            </button>
          );
        })}
      </div>
      </div>
    </>
  );
}
