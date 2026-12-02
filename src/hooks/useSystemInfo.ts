"use client";

import { useEffect, useState } from "react";

export interface SystemInfo {
  battery: {
    level: number;
    charging: boolean;
  };
  network: {
    online: boolean;
    effectiveType: string;
  };
  device: {
    hardwareConcurrency: number;
    deviceMemory: number;
    platform: string;
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
  screen: {
    width: number;
    height: number;
  };
}

const defaults: SystemInfo = {
  battery: { level: 1, charging: false },
  network: { online: true, effectiveType: "4g" },
  device: { hardwareConcurrency: 4, deviceMemory: 8, platform: "Linux" },
  memory: { used: 4.2, total: 8, percentage: 52 },
  screen: { width: 1920, height: 1080 },
};

export function useSystemInfo() {
  const [systemInfo, setSystemInfo] = useState<SystemInfo>(defaults);

  useEffect(() => {
    const update = async () => {
      const next: SystemInfo = {
        battery: { level: 1, charging: false },
        network: {
          online: navigator.onLine,
          effectiveType:
            (navigator as Navigator & { connection?: { effectiveType?: string } })
              .connection?.effectiveType || "4g",
        },
        device: {
          hardwareConcurrency: navigator.hardwareConcurrency || 4,
          deviceMemory:
            (navigator as Navigator & { deviceMemory?: number }).deviceMemory ||
            8,
          platform: navigator.platform || "Linux",
        },
        memory: { used: 0, total: 0, percentage: 0 },
        screen: {
          width: window.screen.width,
          height: window.screen.height,
        },
      };

      try {
        const nav = navigator as Navigator & {
          getBattery?: () => Promise<{
            level: number;
            charging: boolean;
            addEventListener: (type: string, listener: () => void) => void;
          }>;
        };
        if (nav.getBattery) {
          const battery = await nav.getBattery();
          next.battery = {
            level: battery.level,
            charging: battery.charging,
          };
        }
      } catch {
        /* battery API unavailable */
      }

      const perf = performance as Performance & {
        memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number };
      };
      if (perf.memory) {
        const used = perf.memory.usedJSHeapSize / (1024 * 1024 * 1024);
        const total = perf.memory.jsHeapSizeLimit / (1024 * 1024 * 1024);
        next.memory = {
          used: Number(used.toFixed(2)),
          total: Number(total.toFixed(2)),
          percentage: Math.min(100, Math.round((used / total) * 100)),
        };
      } else {
        next.memory = {
          used: 3.1 + Math.random() * 1.5,
          total: next.device.deviceMemory || 8,
          percentage: 40 + Math.floor(Math.random() * 25),
        };
        next.memory.used = Number(next.memory.used.toFixed(2));
      }

      setSystemInfo(next);
    };

    update();
    const id = window.setInterval(update, 5000);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return systemInfo;
}
