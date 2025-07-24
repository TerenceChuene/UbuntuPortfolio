import { Terminal, Folder, Chrome, Settings, FileText, User, Grid3X3, Activity, Calculator, Zap } from "lucide-react";
import { WindowType } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/use-mobile";

interface DockProps {
  onAppClick: (appType: WindowType) => void;
  openWindows: Map<string, any>;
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

export default function Dock({ onAppClick, openWindows }: DockProps) {
  const isMobile = useIsMobile();
  
  const hasOpenWindow = (appType: WindowType | null) => {
    if (!appType) return false;
    return Array.from(openWindows.values()).some(window => window.type === appType);
  };

  // Show fewer apps on mobile
  const displayApps = isMobile ? dockApps.slice(0, 6) : dockApps;

  return (
    <div className={`fixed bg-black/90 backdrop-blur-sm rounded-xl p-2 dock-shadow z-40 ${
      isMobile 
        ? 'bottom-2 left-1/2 transform -translate-x-1/2 flex-row' 
        : 'left-2 top-1/2 transform -translate-y-1/2 flex-col'
    }`}>
      <div className={`flex ${isMobile ? 'flex-row space-x-2' : 'flex-col space-y-2'}`}>
        {displayApps.map((app) => {
          const Icon = app.icon;
          const hasIndicator = hasOpenWindow(app.type);
          
          return (
            <button
              key={app.id}
              onClick={() => app.type && onAppClick(app.type)}
              className={`dock-item relative ${
                isMobile ? 'w-10 h-10' : 'w-12 h-12'
              } rounded-lg flex items-center justify-center ${app.color} hover:text-gray-300 transition-all duration-200`}
              title={app.label}
            >
              <Icon size={isMobile ? 16 : 20} />
              {hasIndicator && <div className="dock-indicator" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
