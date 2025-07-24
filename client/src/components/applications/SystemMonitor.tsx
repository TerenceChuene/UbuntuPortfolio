import { useSystemInfo } from "@/hooks/useSystemInfo";
import { Activity, Cpu, HardDrive, Wifi, Battery, Monitor, MemoryStick } from "lucide-react";

export default function SystemMonitor() {
  const systemInfo = useSystemInfo();

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getDeviceType = () => {
    const ua = systemInfo.device.userAgent.toLowerCase();
    if (ua.includes('mobile')) return 'Mobile Device';
    if (ua.includes('tablet')) return 'Tablet';
    if (ua.includes('electron')) return 'Desktop App';
    return 'Desktop Browser';
  };

  const getOS = () => {
    const platform = systemInfo.device.platform.toLowerCase();
    const ua = systemInfo.device.userAgent.toLowerCase();
    
    if (platform.includes('win') || ua.includes('windows')) return 'Windows';
    if (platform.includes('mac') || ua.includes('mac')) return 'macOS';
    if (platform.includes('linux') || ua.includes('linux')) return 'Linux';
    if (ua.includes('android')) return 'Android';
    if (ua.includes('iphone') || ua.includes('ipad')) return 'iOS';
    return 'Unknown';
  };

  const getBrowser = () => {
    const ua = systemInfo.device.userAgent;
    if (ua.includes('Chrome') && !ua.includes('Edg')) return 'Chrome';
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
    if (ua.includes('Edg')) return 'Edge';
    if (ua.includes('Opera')) return 'Opera';
    return 'Unknown';
  };

  return (
    <div className="p-6 h-full overflow-auto bg-gray-50">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
          <Activity className="mr-2" />
          System Monitor
        </h1>
        <p className="text-gray-600">Real-time system information and device vitals</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Overview */}
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <Monitor className="mr-2 text-blue-500" />
            System Overview
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Device Type:</span>
              <span className="font-medium">{getDeviceType()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Operating System:</span>
              <span className="font-medium">{getOS()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Browser:</span>
              <span className="font-medium">{getBrowser()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Language:</span>
              <span className="font-medium">{systemInfo.device.language}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Platform:</span>
              <span className="font-medium">{systemInfo.device.platform}</span>
            </div>
          </div>
        </div>

        {/* Hardware Information */}
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <Cpu className="mr-2 text-green-500" />
            Hardware
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">CPU Cores:</span>
              <span className="font-medium">{systemInfo.device.hardwareConcurrency}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Device Memory:</span>
              <span className="font-medium">{systemInfo.device.deviceMemory} GB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Screen Resolution:</span>
              <span className="font-medium">{systemInfo.screen.width} × {systemInfo.screen.height}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pixel Ratio:</span>
              <span className="font-medium">{systemInfo.screen.pixelRatio}x</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Color Depth:</span>
              <span className="font-medium">{systemInfo.screen.colorDepth}-bit</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Orientation:</span>
              <span className="font-medium">{systemInfo.screen.orientation}</span>
            </div>
          </div>
        </div>

        {/* Memory Usage */}
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <HardDrive className="mr-2 text-purple-500" />
            Memory Usage
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">JavaScript Heap</span>
                <span className="font-medium">{systemInfo.memory.percentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(systemInfo.memory.percentage, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>{systemInfo.memory.used} MB used</span>
                <span>{systemInfo.memory.total} MB total</span>
              </div>
            </div>
            {systemInfo.performance.memory && (
              <div className="text-sm text-gray-600 space-y-1">
                <div>Total Heap Size: {formatBytes(systemInfo.performance.memory.totalJSHeapSize)}</div>
                <div>Used Heap Size: {formatBytes(systemInfo.performance.memory.usedJSHeapSize)}</div>
                <div>Heap Size Limit: {formatBytes(systemInfo.performance.memory.jsHeapSizeLimit)}</div>
              </div>
            )}
          </div>
        </div>

        {/* Network & Battery */}
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <Wifi className="mr-2 text-blue-500" />
            Network & Power
          </h2>
          <div className="space-y-4">
            {/* Network Status */}
            <div>
              <h3 className="text-md font-medium mb-2">Network Status</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Connection:</span>
                  <span className={`font-medium ${systemInfo.network.online ? 'text-green-600' : 'text-red-600'}`}>
                    {systemInfo.network.online ? 'Online' : 'Offline'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium">{systemInfo.network.effectiveType || 'Unknown'}</span>
                </div>
                {systemInfo.network.downlink > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Downlink:</span>
                    <span className="font-medium">{systemInfo.network.downlink} Mbps</span>
                  </div>
                )}
                {systemInfo.network.rtt > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">RTT:</span>
                    <span className="font-medium">{systemInfo.network.rtt} ms</span>
                  </div>
                )}
              </div>
            </div>

            {/* Battery Status */}
            <div>
              <h3 className="text-md font-medium mb-2 flex items-center">
                <Battery className="mr-1" size={16} />
                Battery Status
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Level:</span>
                  <span className="font-medium">{systemInfo.battery.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      systemInfo.battery.level > 50 ? 'bg-green-500' : 
                      systemInfo.battery.level > 20 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${systemInfo.battery.level}%` }}
                  ></div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${systemInfo.battery.charging ? 'text-green-600' : 'text-gray-800'}`}>
                    {systemInfo.battery.charging ? 'Charging' : 'Not Charging'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Agent */}
      <div className="mt-6 bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">User Agent</h2>
        <code className="text-sm text-gray-600 bg-gray-100 p-3 rounded block overflow-x-auto">
          {systemInfo.device.userAgent}
        </code>
      </div>
    </div>
  );
}