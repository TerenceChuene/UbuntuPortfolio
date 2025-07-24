import { useState, useRef, useEffect } from "react";
import { Search, Grid3X3, List, Settings, Power, User, LogOut } from "lucide-react";
import { WindowType } from "@/hooks/useWindowManager";

interface AppMenuProps {
  show: boolean;
  onHide: () => void;
  onAppClick: (type: WindowType) => void;
  anchorPosition: { x: number; y: number };
}

const applications = [
  { id: 'files', name: 'Files', icon: '📁', type: 'files' as WindowType, category: 'system' },
  { id: 'terminal', name: 'Terminal', icon: '⚫', type: 'terminal' as WindowType, category: 'system' },
  { id: 'calculator', name: 'Calculator', icon: '🔢', type: 'calculator' as WindowType, category: 'utilities' },
  { id: 'system-monitor', name: 'System Monitor', icon: '📊', type: 'system-monitor' as WindowType, category: 'system' },
  { id: 'task-manager', name: 'Task Manager', icon: '⚡', type: 'task-manager' as WindowType, category: 'system' },
  { id: 'settings', name: 'Settings', icon: '⚙️', type: 'settings' as WindowType, category: 'preferences' },
  { id: 'about', name: 'About Me', icon: '👤', type: 'about' as WindowType, category: 'personal' },
  { id: 'browser', name: 'Firefox', icon: '🌍', type: 'browser' as WindowType, category: 'internet' },
  { id: 'editor', name: 'Text Editor', icon: '📝', type: 'editor' as WindowType, category: 'office' },
  // Additional placeholder apps to make it look more realistic
  { id: 'libreoffice-writer', name: 'LibreOffice Writer', icon: '📄', type: 'editor' as WindowType, category: 'office' },
  { id: 'libreoffice-calc', name: 'LibreOffice Calc', icon: '📊', type: 'calculator' as WindowType, category: 'office' },
  { id: 'libreoffice-impress', name: 'LibreOffice Impress', icon: '📽️', type: 'editor' as WindowType, category: 'office' },
  { id: 'gimp', name: 'GIMP', icon: '🎨', type: 'editor' as WindowType, category: 'graphics' },
  { id: 'inkscape', name: 'Inkscape', icon: '✏️', type: 'editor' as WindowType, category: 'graphics' },
  { id: 'thunderbird', name: 'Thunderbird', icon: '📧', type: 'browser' as WindowType, category: 'internet' },
  { id: 'vlc', name: 'VLC Media Player', icon: '🎬', type: 'browser' as WindowType, category: 'multimedia' },
  { id: 'rhythmbox', name: 'Rhythmbox', icon: '🎵', type: 'browser' as WindowType, category: 'multimedia' },
  { id: 'cheese', name: 'Cheese', icon: '📷', type: 'browser' as WindowType, category: 'multimedia' },
  { id: 'shotwell', name: 'Shotwell', icon: '📸', type: 'browser' as WindowType, category: 'multimedia' },
  { id: 'font-viewer', name: 'Font Viewer', icon: '🔤', type: 'browser' as WindowType, category: 'utilities' },
  { id: 'archive-manager', name: 'Archive Manager', icon: '🗜️', type: 'files' as WindowType, category: 'utilities' },
  { id: 'disk-usage', name: 'Disk Usage Analyzer', icon: '💾', type: 'system-monitor' as WindowType, category: 'system' },
  { id: 'software-center', name: 'Ubuntu Software', icon: '📦', type: 'settings' as WindowType, category: 'system' },
];

const categories = [
  { id: 'all', name: 'All', icon: Grid3X3 },
  { id: 'internet', name: 'Internet', icon: Grid3X3 },
  { id: 'office', name: 'Office', icon: Grid3X3 },
  { id: 'multimedia', name: 'Multimedia', icon: Grid3X3 },
  { id: 'graphics', name: 'Graphics', icon: Grid3X3 },
  { id: 'system', name: 'System', icon: Grid3X3 },
  { id: 'utilities', name: 'Utilities', icon: Grid3X3 },
  { id: 'preferences', name: 'Preferences', icon: Grid3X3 },
];

export default function AppMenu({ show, onHide, onAppClick, anchorPosition }: AppMenuProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const menuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onHide();
      }
    };

    if (show) {
      document.addEventListener('mousedown', handleClickOutside);
      // Focus search input when menu opens
      setTimeout(() => searchInputRef.current?.focus(), 100);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [show, onHide]);

  useEffect(() => {
    if (!show) {
      setSearchTerm("");
      setSelectedCategory("all");
    }
  }, [show]);

  if (!show) return null;

  const filteredApps = applications.filter(app => {
    if (searchTerm) {
      return app.name.toLowerCase().includes(searchTerm.toLowerCase());
    }
    if (selectedCategory === 'all') {
      return true;
    }
    return app.category === selectedCategory;
  });

  const handleAppClick = (type: WindowType) => {
    onAppClick(type);
    onHide();
  };

  return (
    <div 
      ref={menuRef}
      className="fixed z-50 bg-gray-900 text-white rounded-xl shadow-2xl overflow-hidden"
      style={{
        right: window.innerWidth < 768 ? '8px' : `${window.innerWidth - anchorPosition.x}px`,
        top: window.innerWidth < 768 ? '12px' : `${anchorPosition.y + 10}px`,
        left: window.innerWidth < 768 ? '8px' : 'auto',
        width: window.innerWidth < 768 ? 'auto' : '480px',
        maxHeight: window.innerWidth < 768 ? 'calc(100vh - 80px)' : '600px',
      }}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">Applications</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1 rounded ${viewMode === 'grid' ? 'bg-gray-700' : 'hover:bg-gray-800'}`}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1 rounded ${viewMode === 'list' ? 'bg-gray-700' : 'hover:bg-gray-800'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Type to search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-md text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Categories */}
      {!searchTerm && (
        <div className="px-4 py-2 border-b border-gray-700">
          <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Applications */}
      <div className="p-4 max-h-80 overflow-y-auto">
        {viewMode === 'grid' ? (
          <div className={`grid ${window.innerWidth < 768 ? 'grid-cols-3 gap-3' : 'grid-cols-4 gap-4'}`}>
            {filteredApps.map((app) => (
              <button
                key={app.id}
                onClick={() => handleAppClick(app.type)}
                className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-gray-800 active:bg-gray-700 transition-colors"
              >
                <div className={window.innerWidth < 768 ? 'text-xl' : 'text-2xl'}>{app.icon}</div>
                <span className="text-xs text-center leading-tight">{app.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            {filteredApps.map((app) => (
              <button
                key={app.id}
                onClick={() => handleAppClick(app.type)}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 active:bg-gray-700 transition-colors text-left"
              >
                <div className="text-lg">{app.icon}</div>
                <div className="flex-1">
                  <div className="font-medium">{app.name}</div>
                  <div className="text-xs text-gray-400 capitalize">{app.category}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {filteredApps.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Search size={32} className="mx-auto mb-3 opacity-50" />
            <p>No applications found</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-gray-800 border-t border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <User size={16} className="text-gray-400" />
            <span className="text-sm text-gray-300">Ubuntu User</span>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-1 rounded hover:bg-gray-700 transition-colors" title="Settings">
              <Settings size={16} className="text-gray-400" />
            </button>
            <button className="p-1 rounded hover:bg-gray-700 transition-colors" title="Log Out">
              <LogOut size={16} className="text-gray-400" />
            </button>
            <button className="p-1 rounded hover:bg-gray-700 transition-colors" title="Power Off">
              <Power size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}