import { useState, useEffect } from "react";
import { Volume2, Wifi, Battery, User, Cpu, HardDrive, Grid3X3 } from "lucide-react";
import { useSystemInfo } from "@/hooks/useSystemInfo";
import { useIsMobile } from "@/hooks/use-mobile";
import UtilityPopup from "./UtilityPopup";
import AppMenu from "./AppMenu";
import { WindowType } from "@/hooks/useWindowManager";

interface TopBarProps {
  onActivitiesClick: () => void;
  onAppClick: (type: WindowType) => void;
}

export default function TopBar({ onActivitiesClick, onAppClick }: TopBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showUtilityPopup, setShowUtilityPopup] = useState(false);
  const [showAppMenu, setShowAppMenu] = useState(false);
  const [popupAnchor, setPopupAnchor] = useState({ x: 0, y: 0 });
  const [appMenuAnchor, setAppMenuAnchor] = useState({ x: 0, y: 0 });
  const systemInfo = useSystemInfo();
  const isMobile = useIsMobile();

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

  const handleUtilityClick = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setPopupAnchor({ x: rect.right, y: rect.bottom });
    setShowUtilityPopup(!showUtilityPopup);
    setShowAppMenu(false);
  };

  const handleAppMenuClick = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setAppMenuAnchor({ x: rect.right, y: rect.bottom });
    setShowAppMenu(!showAppMenu);
    setShowUtilityPopup(false);
  };

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 ${isMobile ? 'h-12' : 'h-10'} bg-black/95 backdrop-blur-sm text-white flex items-center justify-between ${isMobile ? 'px-3' : 'px-4'} z-50`}>
      {/* Activities Button */}
      <button 
        onClick={onActivitiesClick}
        className={`${isMobile ? 'px-2 py-1.5 text-xs' : 'px-3 py-1 text-sm'} rounded font-medium hover:bg-white/10 transition-colors`}
      >
        Activities
      </button>
      
      {/* Date and Time */}
      <div className={`${isMobile ? 'text-xs' : 'text-sm'} font-medium text-center flex items-center ${isMobile ? 'space-x-1' : 'space-x-2'}`}>
        <span>{formatTime(currentTime)}</span>
        {!isMobile && <span>{formatDate(currentTime)}</span>}
      </div>
      
      {/* System Indicators */}
      <div className={`flex items-center ${isMobile ? 'space-x-0.5' : 'space-x-1'}`}>
        {/* CPU Usage - Hidden on mobile */}
        {!isMobile && (
          <button 
            className="flex items-center space-x-1 px-2 py-1 rounded hover:bg-white/10 transition-colors text-xs"
            title={`CPU: ${systemInfo.device.hardwareConcurrency} cores`}
          >
            <Cpu size={12} />
            <span>{systemInfo.device.hardwareConcurrency}</span>
          </button>
        )}

        {/* Memory Usage - Hidden on mobile */}
        {!isMobile && (
          <button 
            className="flex items-center space-x-1 px-2 py-1 rounded hover:bg-white/10 transition-colors text-xs"
            title={`Memory: ${systemInfo.memory.used}MB / ${systemInfo.memory.total}MB (${systemInfo.memory.percentage}%)`}
          >
            <HardDrive size={12} />
            <span>{systemInfo.memory.percentage}%</span>
          </button>
        )}

        {/* Volume - Smaller on mobile */}
        <button 
          onClick={handleUtilityClick}
          className={`${isMobile ? 'p-0.5' : 'p-1'} rounded hover:bg-white/10 transition-colors`} 
          title="Volume"
        >
          <Volume2 size={isMobile ? 12 : 14} />
        </button>

        {/* Network - Smaller on mobile */}
        <button 
          onClick={handleUtilityClick}
          className={`${isMobile ? 'p-0.5' : 'p-1'} rounded hover:bg-white/10 transition-colors ${systemInfo.network.online ? 'text-green-400' : 'text-red-400'}`}
          title={`Network: ${systemInfo.network.online ? 'Connected' : 'Disconnected'} (${systemInfo.network.effectiveType})`}
        >
          <Wifi size={isMobile ? 12 : 14} />
        </button>

        {/* Battery */}
        <button 
          onClick={handleUtilityClick}
          className={`flex items-center ${isMobile ? 'space-x-0.5 px-1 py-0.5' : 'space-x-1 px-2 py-1'} rounded hover:bg-white/10 transition-colors text-xs ${
            systemInfo.battery.level > 50 ? 'text-green-400' : 
            systemInfo.battery.level > 20 ? 'text-yellow-400' : 'text-red-400'
          }`}
          title={`Battery: ${systemInfo.battery.level}% ${systemInfo.battery.charging ? '(Charging)' : ''}`}
        >
          <Battery size={isMobile ? 10 : 12} />
          <span className={isMobile ? 'text-xs' : ''}>{systemInfo.battery.level}%</span>
        </button>

        {/* App Menu */}
        <button 
          onClick={handleAppMenuClick}
          className={`${isMobile ? 'p-0.5' : 'p-1'} rounded hover:bg-white/10 transition-colors`} 
          title="Show Applications"
        >
          <Grid3X3 size={isMobile ? 12 : 14} />
        </button>

        {/* User */}
        <button 
          onClick={handleUtilityClick}
          className={`${isMobile ? 'p-0.5' : 'p-1'} rounded hover:bg-white/10 transition-colors`} 
          title="User Account"
        >
          <User size={isMobile ? 12 : 14} />
        </button>
      </div>
      </div>

      {/* Utility Popup */}
      <UtilityPopup 
        show={showUtilityPopup}
        onHide={() => setShowUtilityPopup(false)}
        anchorPosition={popupAnchor}
      />

      {/* App Menu */}
      <AppMenu 
        show={showAppMenu}
        onHide={() => setShowAppMenu(false)}
        onAppClick={onAppClick}
        anchorPosition={appMenuAnchor}
      />
    </>
  );
}
