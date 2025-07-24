import { useState, useEffect } from "react";
import { Volume2, Wifi, Battery, User } from "lucide-react";

interface TopBarProps {
  onActivitiesClick: () => void;
}

export default function TopBar({ onActivitiesClick }: TopBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed top-0 left-0 right-0 h-10 bg-black/95 backdrop-blur-sm text-white flex items-center justify-between px-4 z-50">
      {/* Activities Button */}
      <button 
        onClick={onActivitiesClick}
        className="px-3 py-1 rounded text-sm font-medium hover:bg-white/10 transition-colors"
      >
        Activities
      </button>
      
      {/* Date and Time */}
      <div className="text-sm font-medium text-center flex items-center space-x-2">
        <span>{formatTime(currentTime)}</span>
        <span>{formatDate(currentTime)}</span>
      </div>
      
      {/* System Indicators */}
      <div className="flex items-center space-x-2">
        <button className="p-1 rounded hover:bg-white/10 transition-colors">
          <Volume2 size={14} />
        </button>
        <button className="p-1 rounded hover:bg-white/10 transition-colors">
          <Wifi size={14} />
        </button>
        <button className="p-1 rounded hover:bg-white/10 transition-colors">
          <Battery size={14} />
        </button>
        <button className="p-1 rounded hover:bg-white/10 transition-colors">
          <User size={14} />
        </button>
      </div>
    </div>
  );
}
