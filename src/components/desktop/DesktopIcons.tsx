"use client";

import Image from "next/image";
import type { WindowType } from "@/hooks/useWindowManager";

interface DesktopIconsProps {
  onOpen: (type: WindowType) => void;
}

const icons: { label: string; icon: string; type: WindowType }[] = [
  { label: "Home", icon: "/icons/home.png", type: "files" },
  { label: "About Me", icon: "/icons/about.png", type: "about" },
  { label: "Projects", icon: "/icons/projects.png", type: "projects" },
  { label: "Terminal", icon: "/icons/terminal.png", type: "terminal" },
];

export default function DesktopIcons({ onOpen }: DesktopIconsProps) {
  return (
    <div className="absolute top-12 left-4 z-[5] flex flex-col gap-3 pointer-events-auto">
      {icons.map((item) => (
        <button
          key={item.label}
          type="button"
          onDoubleClick={() => onOpen(item.type)}
          onClick={() => {
            if (window.matchMedia("(max-width: 768px)").matches) {
              onOpen(item.type);
            }
          }}
          className="group flex flex-col items-center w-[76px] p-1.5 rounded-md hover:bg-white/15 focus:bg-white/20 outline-none"
          title={`Open ${item.label}`}
        >
          <Image
            src={item.icon}
            alt={item.label}
            width={48}
            height={48}
            className="object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] group-active:scale-95 transition-transform"
            draggable={false}
          />
          <span className="mt-1 text-[11px] leading-tight text-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] px-1 rounded-sm group-hover:bg-[#3584e4]/80">
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
}
