import { useState, useEffect } from "react";

export interface SystemInfo {
  battery: {
    level: number;
    charging: boolean;
    chargingTime: number;
    dischargingTime: number;
  };
  network: {
    online: boolean;
    effectiveType: string;
    downlink: number;
    rtt: number;
  };
  device: {
    userAgent: string;
    platform: string;
    language: string;
    cookieEnabled: boolean;
    onLine: boolean;
    deviceMemory: number;
    hardwareConcurrency: number;
  };
  screen: {
    width: number;
    height: number;
    pixelRatio: number;
    colorDepth: number;
    orientation: string;
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
  performance: {
    timing: PerformanceTiming | null;
    memory: any;
  };
}

export function useSystemInfo() {
  const [systemInfo, setSystemInfo] = useState<SystemInfo>({
    battery: {
      level: 0,
      charging: false,
      chargingTime: 0,
      dischargingTime: 0,
    },
    network: {
      online: navigator.onLine,
      effectiveType: 'unknown',
      downlink: 0,
      rtt: 0,
    },
    device: {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      cookieEnabled: navigator.cookieEnabled,
      onLine: navigator.onLine,
      deviceMemory: (navigator as any).deviceMemory || 4,
      hardwareConcurrency: navigator.hardwareConcurrency || 4,
    },
    screen: {
      width: screen.width,
      height: screen.height,
      pixelRatio: window.devicePixelRatio,
      colorDepth: screen.colorDepth,
      orientation: screen.orientation?.type || 'unknown',
    },
    memory: {
      used: 0,
      total: 0,
      percentage: 0,
    },
    performance: {
      timing: performance.timing || null,
      memory: (performance as any).memory || null,
    },
  });

  useEffect(() => {
    const updateSystemInfo = async () => {
      try {
        // Battery API
        if ('getBattery' in navigator) {
          const battery = await (navigator as any).getBattery();
          setSystemInfo(prev => ({
            ...prev,
            battery: {
              level: Math.round(battery.level * 100),
              charging: battery.charging,
              chargingTime: battery.chargingTime,
              dischargingTime: battery.dischargingTime,
            },
          }));
        }

        // Network Information API
        const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
        if (connection) {
          setSystemInfo(prev => ({
            ...prev,
            network: {
              ...prev.network,
              effectiveType: connection.effectiveType || 'unknown',
              downlink: connection.downlink || 0,
              rtt: connection.rtt || 0,
            },
          }));
        }

        // Memory usage estimation
        if ((performance as any).memory) {
          const memory = (performance as any).memory;
          setSystemInfo(prev => ({
            ...prev,
            memory: {
              used: Math.round(memory.usedJSHeapSize / (1024 * 1024)),
              total: Math.round(memory.totalJSHeapSize / (1024 * 1024)),
              percentage: Math.round((memory.usedJSHeapSize / memory.totalJSHeapSize) * 100),
            },
          }));
        }

      } catch (error) {
        console.warn('Some system APIs are not available:', error);
      }
    };

    updateSystemInfo();

    // Update system info periodically
    const interval = setInterval(updateSystemInfo, 30000); // Every 30 seconds

    // Listen for online/offline events
    const handleOnline = () => {
      setSystemInfo(prev => ({
        ...prev,
        network: { ...prev.network, online: true },
        device: { ...prev.device, onLine: true },
      }));
    };

    const handleOffline = () => {
      setSystemInfo(prev => ({
        ...prev,
        network: { ...prev.network, online: false },
        device: { ...prev.device, onLine: false },
      }));
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Listen for screen orientation changes
    const handleOrientationChange = () => {
      setSystemInfo(prev => ({
        ...prev,
        screen: {
          ...prev.screen,
          width: screen.width,
          height: screen.height,
          orientation: screen.orientation?.type || 'unknown',
        },
      }));
    };

    if (screen.orientation) {
      screen.orientation.addEventListener('change', handleOrientationChange);
    }

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (screen.orientation) {
        screen.orientation.removeEventListener('change', handleOrientationChange);
      }
    };
  }, []);

  return systemInfo;
}