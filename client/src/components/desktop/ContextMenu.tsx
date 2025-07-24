import { Plus, FileText, Terminal as TerminalIcon, Settings } from "lucide-react";

interface ContextMenuProps {
  x: number;
  y: number;
  show: boolean;
  onHide: () => void;
  onMenuClick: (action: string) => void;
}

export default function ContextMenu({ x, y, show, onHide, onMenuClick }: ContextMenuProps) {
  if (!show) return null;

  const menuItems = [
    { id: 'new-folder', icon: Plus, label: 'New Folder', action: 'new-folder' },
    { id: 'new-document', icon: FileText, label: 'New Document', action: 'new-document' },
    { id: 'separator', label: '', action: '' },
    { id: 'terminal', icon: TerminalIcon, label: 'Open Terminal', action: 'terminal' },
    { id: 'settings', icon: Settings, label: 'Settings', action: 'settings' },
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onHide}
      />
      
      {/* Context Menu */}
      <div
        className="fixed bg-white rounded-lg shadow-lg border context-menu z-50 min-w-48 animate-fade-in"
        style={{ left: x, top: y }}
      >
        <div className="py-1">
          {menuItems.map((item) => {
            if (item.id === 'separator') {
              return <hr key={item.id} className="my-1" />;
            }

            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onMenuClick(item.action)}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2 transition-colors"
              >
                {Icon && <Icon size={14} />}
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
