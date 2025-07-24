import { useState } from "react";
import { 
  Volume2, 
  Monitor, 
  Mouse, 
  Keyboard, 
  Printer, 
  Usb, 
  Palette, 
  Globe, 
  Shield,
  Wifi,
  Bluetooth,
  Settings as SettingsIcon,
  ChevronRight,
  Power,
  HardDrive,
  Cpu,
  Info
} from "lucide-react";
import { useSystemInfo } from "@/hooks/useSystemInfo";
import { useIsMobile } from "@/hooks/use-mobile";

const settingsCategories = [
  { id: 'sound', icon: Volume2, label: 'Sound', description: 'Volume levels, input and output devices' },
  { id: 'power', icon: Power, label: 'Power', description: 'Power button, automatic suspend, screen brightness' },
  { id: 'displays', icon: Monitor, label: 'Displays', description: 'Resolution, arrangement, refresh rate' },
  { id: 'mouse', icon: Mouse, label: 'Mouse & Touchpad', description: 'Primary button, pointer speed, scrolling' },
  { id: 'keyboard', icon: Keyboard, label: 'Keyboard', description: 'Input sources, shortcuts, special character entry' },
  { id: 'printers', icon: Printer, label: 'Printers', description: 'Add printers, printing preferences' },
  { id: 'removable', icon: Usb, label: 'Removable Media', description: 'CD/DVD, USB drives, media handling' },
  { id: 'color', icon: Palette, label: 'Color', description: 'Color profiles for displays and printers' },
  { id: 'region', icon: Globe, label: 'Region & Language', description: 'Language, date format, number format' },
  { id: 'accessibility', icon: Shield, label: 'Accessibility', description: 'Screen reader, visual and motor accessibility' },
];

export default function Settings() {
  const [selectedCategory, setSelectedCategory] = useState('about');
  const systemInfo = useSystemInfo();
  const isMobile = useIsMobile();

  const renderCategoryContent = () => {
    switch (selectedCategory) {
      case 'about':
        return (
          <div className="flex-1 p-6">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 bg-orange-500 rounded-lg flex items-center justify-center">
                  <div className="text-white font-bold text-2xl">U</div>
                </div>
                <div>
                  <h1 className="text-3xl font-light text-gray-800">Ubuntu</h1>
                  <p className="text-gray-600">22.04.3 LTS</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Device Name</span>
                    <span className="font-medium">{systemInfo.device.platform || 'Ubuntu Desktop'}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Hardware Model</span>
                    <span className="font-medium">{systemInfo.device.userAgent.includes('Mac') ? 'MacBook Pro' : 'Desktop Computer'}</span>
                  </div>

                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Memory</span>
                    <span className="font-medium">{(systemInfo.memory.total / 1024).toFixed(1)} GB</span>
                  </div>

                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Processor</span>
                    <span className="font-medium">
                      {systemInfo.device.hardwareConcurrency} cores @ {systemInfo.device.platform}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Graphics</span>
                    <span className="font-medium">Integrated Graphics</span>
                  </div>

                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Disk Capacity</span>
                    <span className="font-medium">500.1 GB</span>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-gray-800 mb-2">System Information</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>OS: Ubuntu 22.04.3 LTS (Jammy Jellyfish)</p>
                    <p>Kernel: Linux 5.15.0-88-generic</p>
                    <p>Desktop: GNOME 42.9</p>
                    <p>Browser: {systemInfo.device.userAgent.includes('Chrome') ? 'Chrome' : 'Firefox'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'sound':
        return (
          <div className="flex-1 p-6">
            <h2 className="text-2xl font-light text-gray-800 mb-6">Sound</h2>
            <div className="max-w-2xl space-y-6">
              <div>
                <h3 className="font-medium text-gray-800 mb-4">Output</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Output Device</label>
                    <select className="w-full p-2 border border-gray-300 rounded-md">
                      <option>Built-in Audio Analog Stereo</option>
                      <option>HDMI / DisplayPort</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Volume</label>
                    <input type="range" className="w-full" min="0" max="100" defaultValue="75" />
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-800 mb-4">Input</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Input Device</label>
                    <select className="w-full p-2 border border-gray-300 rounded-md">
                      <option>Built-in Microphone</option>
                      <option>External Microphone</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Input Level</label>
                    <input type="range" className="w-full" min="0" max="100" defaultValue="50" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'displays':
        return (
          <div className="flex-1 p-6">
            <h2 className="text-2xl font-light text-gray-800 mb-6">Displays</h2>
            <div className="max-w-2xl space-y-6">
              <div className="bg-gray-100 p-6 rounded-lg">
                <div className="w-full h-32 bg-gray-300 rounded border-2 border-gray-400 relative">
                  <div className="absolute inset-2 bg-blue-500 rounded flex items-center justify-center text-white font-medium">
                    Built-in Display
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Resolution</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>1920 × 1080 (16:9)</option>
                    <option>1680 × 1050 (16:10)</option>
                    <option>1440 × 900 (16:10)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Refresh Rate</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>60.00 Hz</option>
                    <option>59.93 Hz</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Scale</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>100%</option>
                    <option>125%</option>
                    <option>150%</option>
                    <option>200%</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex-1 p-6">
            <h2 className="text-2xl font-light text-gray-800 mb-6">
              {settingsCategories.find(cat => cat.id === selectedCategory)?.label || 'Settings'}
            </h2>
            <div className="max-w-2xl">
              <div className="text-center py-12">
                <SettingsIcon size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">Coming Soon</h3>
                <p className="text-gray-500">This settings panel will be available in a future update.</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`flex h-full bg-white ${isMobile ? 'flex-col' : ''}`}>
      {/* Sidebar */}
      <div className={`${isMobile ? 'w-full' : 'w-80'} bg-gray-50 border-r border-gray-200 ${isMobile ? 'max-h-48 overflow-y-auto' : ''}`}>
        <div className={`${isMobile ? 'p-2' : 'p-4'}`}>
          <div className="relative">
            <input
              type="text"
              placeholder="Search settings"
              className={`w-full pl-8 pr-4 ${isMobile ? 'py-1.5 text-xs' : 'py-2 text-sm'} bg-white border border-gray-300 rounded-md`}
            />
            <SettingsIcon size={16} className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className={`${isMobile ? 'px-1' : 'px-2'}`}>
          <button
            onClick={() => setSelectedCategory('about')}
            className={`w-full flex items-center space-x-3 ${isMobile ? 'px-2 py-1.5' : 'px-3 py-2'} rounded-md text-left transition-colors ${
              selectedCategory === 'about'
                ? 'bg-orange-100 text-orange-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Info size={isMobile ? 16 : 20} />
            <span className={`font-medium ${isMobile ? 'text-sm' : ''}`}>About</span>
          </button>
        </div>

        <div className={`${isMobile ? 'px-1 mt-2 grid grid-cols-2 gap-1' : 'px-2 mt-4'}`}>
          {settingsCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`w-full flex items-center space-x-2 ${isMobile ? 'px-2 py-1.5' : 'px-3 py-2'} rounded-md text-left transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={isMobile ? 16 : 20} />
                <span className={`font-medium ${isMobile ? 'text-xs' : ''}`}>{category.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 ${isMobile ? 'overflow-y-auto' : ''}`}>
        {renderCategoryContent()}
      </div>
    </div>
  );
}