import { Terminal, Folder, Chrome, Settings, FileText, User, Grid3X3 } from "lucide-react";
import { WindowType } from "@/hooks/useWindowManager";

interface DockProps {
  onAppClick: (appType: WindowType) => void;
  openWindows: Map<string, any>;
}

const dockApps = [
  { id: 'show-apps', icon: Grid3X3, label: 'Show Applications', type: null, color: 'text-orange-500' },
  { id: 'terminal', icon: Terminal, label: 'Terminal', type: 'terminal' as WindowType, color: 'text-white' },
  { id: 'files', icon: Folder, label: 'Files', type: 'files' as WindowType, color: 'text-white' },
  { id: 'firefox', icon: Chrome, label: 'Chrome', type: 'browser' as WindowType, color: 'text-white' },
  { id: 'settings', icon: Settings, label: 'Settings', type: 'settings' as WindowType, color: 'text-white' },
  { id: 'editor', icon: FileText, label: 'Text Editor', type: 'editor' as WindowType, color: 'text-white' },
  { id: 'about', icon: User, label: 'About Me', type: 'about' as WindowType, color: 'text-white' },
];

export default function Dock({ onAppClick, openWindows }: DockProps) {
  const hasOpenWindow = (appType: WindowType | null) => {
    if (!appType) return false;
    return Array.from(openWindows.values()).some(window => window.type === appType);
  };

  return (
    <div className="fixed left-2 top-1/2 transform -translate-y-1/2 bg-black/90 backdrop-blur-sm rounded-xl p-2 dock-shadow z-40">
      <div className="flex flex-col space-y-2">
        {dockApps.map((app) => {
          const Icon = app.icon;
          const hasIndicator = hasOpenWindow(app.type);
          
          return (
            <button
              key={app.id}
              onClick={() => app.type && onAppClick(app.type)}
              className={`dock-item relative w-12 h-12 rounded-lg flex items-center justify-center ${app.color} hover:text-gray-300 transition-all duration-200`}
              title={app.label}
            >
              <Icon size={20} />
              {hasIndicator && <div className="dock-indicator" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
