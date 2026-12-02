"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useSystemInfo } from "@/hooks/useSystemInfo";
import { useIsMobile } from "@/hooks/use-mobile";
import type { WindowType } from "@/hooks/useWindowManager";
import { MACHINE } from "@/lib/apps";
import { portfolio } from "@/lib/portfolio";

interface TopBarProps {
  onActivitiesClick: () => void;
  onAppClick: (type: WindowType) => void;
}

function StatusIcon({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={16}
      height={16}
      className={`opacity-95 ${className || ""}`}
      style={{ filter: "invert(1)" }}
      unoptimized
    />
  );
}

export default function TopBar({ onActivitiesClick, onAppClick }: TopBarProps) {
  const [now, setNow] = useState(new Date());
  const systemInfo = useSystemInfo();
  const isMobile = useIsMobile();

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = now.toLocaleDateString([], {
    weekday: isMobile ? "short" : "long",
    month: "short",
    day: "numeric",
  });

  const batteryPct = Math.round(systemInfo.battery.level * 100);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-7 bg-[#1e1e1e] text-white text-[12px] flex items-center justify-between px-2 select-none shadow-sm">
      <div className="flex items-center gap-1 min-w-0">
        <button
          type="button"
          onClick={onActivitiesClick}
          className="flex items-center gap-1.5 px-2 h-6 rounded-md hover:bg-white/10 font-medium"
        >
          <Image
            src="/icons/start-here.png"
            alt="Ubuntu"
            width={16}
            height={16}
            className="object-contain"
          />
          <span>Activities</span>
        </button>
        {!isMobile && (
          <button
            type="button"
            onClick={() => onAppClick("about")}
            className="px-2 h-6 rounded-md hover:bg-white/10 text-white/85 truncate max-w-[240px]"
          >
            {portfolio.shortName} — {MACHINE.hostname}
          </button>
        )}
      </div>

      <button
        type="button"
        className="absolute left-1/2 -translate-x-1/2 px-3 h-6 rounded-md hover:bg-white/10 font-medium tabular-nums"
        aria-label="Clock"
      >
        {isMobile ? time : `${date}  ${time}`}
      </button>

      <div className="flex items-center gap-2 text-white/90 pr-0.5">
        {!isMobile && (
          <span className="text-white/55 tabular-nums hidden sm:inline">
            {MACHINE.cpu.split(" ").slice(-1)[0]} · {systemInfo.memory.percentage}%
          </span>
        )}
        {systemInfo.network.online ? (
          <StatusIcon src="/icons/status/wifi.svg" alt="Wi-Fi" />
        ) : (
          <StatusIcon src="/icons/status/wifi-off.svg" alt="Offline" />
        )}
        {!isMobile && (
          <StatusIcon src="/icons/status/volume.svg" alt="Volume" />
        )}
        <span className="flex items-center gap-1 tabular-nums">
          <StatusIcon
            src={
              systemInfo.battery.charging
                ? "/icons/status/battery-charging.svg"
                : "/icons/status/battery.svg"
            }
            alt="Battery"
          />
          {!isMobile && <span className="text-[11px]">{batteryPct}%</span>}
        </span>
        <button
          type="button"
          onClick={() => onAppClick("settings")}
          className="p-0.5 rounded hover:bg-white/10"
          aria-label="Power"
        >
          <StatusIcon src="/icons/status/power.svg" alt="Power" />
        </button>
      </div>
    </header>
  );
}
