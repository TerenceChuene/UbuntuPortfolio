import { useState, useEffect, useRef } from "react";
import { Volume2, Wifi, Battery, Settings, Power, Monitor, Bluetooth, Moon, Sun, Keyboard, HardDrive } from "lucide-react";
import { useSystemInfo } from "@/hooks/useSystemInfo";

interface UtilityPopupProps {
  show: boolean;
  onHide: () => void;
  anchorPosition: { x: number; y: number };
}

export default function UtilityPopup({ show, onHide, anchorPosition }: UtilityPopupProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [volume, setVolume] = useState(75);
  const [brightness, setBrightness] = useState(80);
  const popupRef = useRef<HTMLDivElement>(null);
  const systemInfo = useSystemInfo();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        onHide();
      }
    };

    if (show) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [show, onHide]);

  if (!show) return null;

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div 
      ref={popupRef}
      className="fixed z-50 bg-gray-800 text-white rounded-xl shadow-2xl p-4 min-w-80"
      style={{
        right: `${window.innerWidth - anchorPosition.x}px`,
        top: `${anchorPosition.y + 10}px`,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Battery size={16} className="text-green-400" />
          <span className="text-sm font-medium">{systemInfo.battery.level}%</span>
        </div>
        <div className="flex items-center space-x-2">
          <Settings size={16} />
          <Power size={16} />
        </div>
      </div>

      {/* Volume Control */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Volume2 size={16} />
            <span className="text-sm">Volume</span>
          </div>
        </div>
        <div className="relative">
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
          />
          <div 
            className="absolute top-0 left-0 h-2 bg-blue-500 rounded-lg pointer-events-none"
            style={{ width: `${volume}%` }}
          />
        </div>
      </div>

      {/* Brightness Control */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Sun size={16} />
            <span className="text-sm">Brightness</span>
          </div>
        </div>
        <div className="relative">
          <input
            type="range"
            min="0"
            max="100"
            value={brightness}
            onChange={(e) => setBrightness(Number(e.target.value))}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
          />
          <div 
            className="absolute top-0 left-0 h-2 bg-yellow-500 rounded-lg pointer-events-none"
            style={{ width: `${brightness}%` }}
          />
        </div>
      </div>

      {/* Quick Settings Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* Wi-Fi */}
        <button className={`flex flex-col items-center p-3 rounded-lg transition-colors ${
          systemInfo.network.online ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300'
        }`}>
          <Wifi size={20} className="mb-1" />
          <span className="text-xs">Wi-Fi</span>
          <span className="text-xs opacity-75">{systemInfo.network.online ? 'Connected' : 'Off'}</span>
        </button>

        {/* Bluetooth */}
        <button className="flex flex-col items-center p-3 rounded-lg bg-gray-700 text-gray-300 transition-colors hover:bg-gray-600">
          <Bluetooth size={20} className="mb-1" />
          <span className="text-xs">Bluetooth</span>
          <span className="text-xs opacity-75">Off</span>
        </button>

        {/* Power Mode */}
        <button className="flex flex-col items-center p-3 rounded-lg bg-gray-700 text-gray-300 transition-colors hover:bg-gray-600">
          <Monitor size={20} className="mb-1" />
          <span className="text-xs">Power Mode</span>
          <span className="text-xs opacity-75">Balanced</span>
        </button>

        {/* Night Light */}
        <button 
          onClick={toggleDarkMode}
          className={`flex flex-col items-center p-3 rounded-lg transition-colors ${
            isDarkMode ? 'bg-yellow-600 text-white' : 'bg-gray-700 text-gray-300'
          }`}
        >
          {isDarkMode ? <Moon size={20} className="mb-1" /> : <Sun size={20} className="mb-1" />}
          <span className="text-xs">Night Light</span>
        </button>

        {/* Dark Style */}
        <button className="flex flex-col items-center p-3 rounded-lg bg-gray-700 text-gray-300 transition-colors hover:bg-gray-600">
          <Moon size={20} className="mb-1" />
          <span className="text-xs">Dark Style</span>
        </button>

        {/* Keyboard */}
        <button className="flex flex-col items-center p-3 rounded-lg bg-blue-600 text-white transition-colors">
          <Keyboard size={20} className="mb-1" />
          <span className="text-xs">Keyboard</span>
        </button>
      </div>

      {/* System Information */}
      <div className="border-t border-gray-700 pt-3">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-400">CPU:</span>
            <span>{systemInfo.device.hardwareConcurrency} cores</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Memory:</span>
            <span>{systemInfo.memory.percentage}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Battery:</span>
            <span>{systemInfo.battery.level}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Network:</span>
            <span>{systemInfo.network.effectiveType}</span>
          </div>
        </div>
      </div>
    </div>
  );
}