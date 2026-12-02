"use client";

import { useState } from "react";
import { Settings as SettingsIcon, Image as ImageIcon, Palette } from "lucide-react";
import { MACHINE } from "@/lib/apps";
import { cn } from "@/lib/utils";
import { portfolio } from "@/lib/portfolio";

interface SettingsProps {
  wallpaper: string;
  onWallpaperChange: (url: string) => void;
}

const wallpapers = [
  {
    id: "current",
    label: "Current Desktop",
    url: "/wallpapers/desktop-wallpaper.jpg",
  },
  {
    id: "alt",
    label: "Laptop Wallpaper",
    url: "/wallpapers/desktop-wallpaper-alt.jpg",
  },
  {
      id: "ubuntu",
      label: "Ubuntu Classic",
      url: "/wallpapers/ubuntu-wallpaper.png",
    },
  {
    id: "ubuntu",
    label: "Profile 3",
    url: "/wallpapers/profile3.jpg",
  },
{
  id: "ubuntu",
  label: "Ubuntu Classic",
  url: "/wallpapers/ubuntu-wallpaper.png",
},

];

export default function Settings({
  wallpaper,
  onWallpaperChange,
}: SettingsProps) {
  const [section, setSection] = useState<"appearance" | "about">("appearance");

  return (
    <div className="h-full flex flex-col md:flex-row bg-[#f4f3f1]">
      <aside className="md:w-48 border-b md:border-b-0 md:border-r border-black/10 bg-[#ebe9e6] p-2 grid grid-cols-2 md:grid-cols-1 gap-1">
        <button
          type="button"
          onClick={() => setSection("appearance")}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left",
            section === "appearance"
              ? "bg-ubuntu-orange text-white"
              : "hover:bg-black/5"
          )}
        >
          <Palette size={16} />
          Appearance
        </button>
        <button
          type="button"
          onClick={() => setSection("about")}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left",
            section === "about"
              ? "bg-ubuntu-orange text-white"
              : "hover:bg-black/5"
          )}
        >
          <SettingsIcon size={16} />
          About
        </button>
      </aside>

      <div className="flex-1 overflow-auto p-5">
        {section === "appearance" ? (
          <div>
            <h2 className="font-semibold text-gray-900 mb-1 flex items-center gap-2">
              <ImageIcon size={18} />
              Wallpaper
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Choose a desktop background. Changes apply instantly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {wallpapers.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onWallpaperChange(w.url)}
                  className={cn(
                    "rounded-xl overflow-hidden border-2 text-left transition-all",
                    wallpaper === w.url
                      ? "border-ubuntu-orange shadow-md"
                      : "border-transparent hover:border-black/20"
                  )}
                >
                  <div
                    className="h-24 bg-cover bg-center"
                    style={{ backgroundImage: `url("${w.url}")` }}
                  />
                  <div className="px-3 py-2 text-sm bg-white">{w.label}</div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-gray-700">
            <h2 className="font-semibold text-gray-900 text-base">
              Ubuntu Portfolio Desktop
            </h2>
            <p>
              A creative desktop experience built with Next.js to showcase{" "}
              {portfolio.name}&apos;s work.
            </p>
            <ul className="space-y-1 text-gray-600">
              <li>OS: {MACHINE.os}</li>
              <li>Host: {MACHINE.hostname}</li>
              <li>Theme: {MACHINE.theme}</li>
              <li>Icons: {MACHINE.iconTheme}</li>
              <li>CPU: {MACHINE.cpu}</li>
              <li>Stack: Next.js, React, Tailwind, Framer Motion</li>
              <li>Portfolio: {portfolio.name}</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
