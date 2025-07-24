import { useState, useRef, useEffect } from "react";
import { Terminal, Folder, Chrome, Settings, FileText, User, Activity, Calculator, Zap } from "lucide-react";
import { WindowType } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/use-mobile";

interface ActivitiesOverlayProps {
  show: boolean;
  onHide: () => void;
  onAppClick: (appType: WindowType) => void;
}

const applications = [
  { id: 'terminal', icon: Terminal, label: 'Terminal', type: 'terminal' as WindowType },
  { id: 'files', icon: Folder, label: 'Files', type: 'files' as WindowType },
  { id: 'browser', icon: Chrome, label: 'Firefox', type: 'browser' as WindowType },
  { id: 'system-monitor', icon: Activity, label: 'System Monitor', type: 'system-monitor' as WindowType },
  { id: 'task-manager', icon: Zap, label: 'Task Manager', type: 'task-manager' as WindowType },
  { id: 'calculator', icon: Calculator, label: 'Calculator', type: 'calculator' as WindowType },
  { id: 'settings', icon: Settings, label: 'Settings', type: 'settings' as WindowType },
  { id: 'editor', icon: FileText, label: 'Text Editor', type: 'editor' as WindowType },
  { id: 'about', icon: User, label: 'About Me', type: 'about' as WindowType },
];

export default function ActivitiesOverlay({ show, onHide, onAppClick }: ActivitiesOverlayProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (show && searchInputRef.current) {
      searchInputRef.current.focus();
    }
    if (!show) {
      setSearchTerm("");
    }
  }, [show]);

  const filteredApps = applications.filter(app =>
    app.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBackdropClick = (e: React.MouseEvent) => {
    // Close when clicking anywhere except on app icons
    const target = e.target as HTMLElement;
    if (!target.closest('.app-icon') && !target.closest('.search-input')) {
      onHide();
    }
  };

  const handleAppClick = (appType: WindowType) => {
    onAppClick(appType);
    onHide();
  };

  if (!show) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="h-full w-full flex flex-col">
        {/* Search Bar */}
        <div className={`flex justify-center ${isMobile ? 'pt-16 px-4' : 'pt-20'}`}>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Type to search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`search-input ${isMobile ? 'w-full max-w-sm px-3 py-2 text-base' : 'w-96 px-4 py-3 text-lg'} rounded-lg bg-white text-gray-800 outline-none shadow-lg`}
          />
        </div>
        
        {/* Application Grid */}
        <div className="flex-1 flex items-center justify-center px-4">
          <div className={`grid ${isMobile ? 'gap-4 grid-cols-3' : 'gap-8 grid-cols-6'} max-w-4xl animate-slide-up`}>
            {filteredApps.map((app) => {
              const Icon = app.icon;
              return (
                <button
                  key={app.id}
                  onClick={() => handleAppClick(app.type)}
                  className={`app-icon flex flex-col items-center ${isMobile ? 'space-y-1 p-3' : 'space-y-2 p-4'} rounded-lg hover:bg-white/10 active:bg-white/20 cursor-pointer transition-all duration-200 text-white ${isMobile ? 'active:scale-95' : 'hover:scale-105'}`}
                >
                  <Icon size={isMobile ? 32 : 48} />
                  <span className={`${isMobile ? 'text-xs' : 'text-sm'} font-medium text-center leading-tight`}>{app.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* No results message */}
        {filteredApps.length === 0 && searchTerm && (
          <div className="flex-1 flex items-center justify-center text-white">
            <div className="text-center">
              <div className="text-4xl mb-2">🔍</div>
              <div className="text-lg">No applications found</div>
              <div className="text-sm text-gray-300">Try a different search term</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
