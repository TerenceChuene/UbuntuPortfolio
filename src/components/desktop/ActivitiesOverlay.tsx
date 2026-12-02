"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import type { WindowType } from "@/hooks/useWindowManager";
import { APP_GRID } from "@/lib/apps";

interface ActivitiesOverlayProps {
  show: boolean;
  onHide: () => void;
  onAppClick: (type: WindowType) => void;
}

export default function ActivitiesOverlay({
  show,
  onHide,
  onAppClick,
}: ActivitiesOverlayProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return APP_GRID;
    return APP_GRID.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-[#1a1a1a]/78 backdrop-blur-2xl"
          onClick={onHide}
        >
          <div
            className="max-w-4xl mx-auto pt-14 md:pt-20 px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mb-8 max-w-xl mx-auto">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
              />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type to search"
                className="w-full rounded-xl bg-white/10 border border-white/12 text-white placeholder:text-white/40 pl-11 pr-4 py-3 outline-none focus:border-[#3584e4]/70"
              />
            </div>

            <div className="grid grid-cols-3 md:grid-cols-4 gap-5 md:gap-8 justify-items-center">
              {filtered.map((app) => (
                <button
                  key={app.type}
                  type="button"
                  onClick={() => {
                    onAppClick(app.type);
                    onHide();
                    setQuery("");
                  }}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-white/10 transition-colors w-28 md:w-32"
                >
                  <Image
                    src={app.icon}
                    alt={app.label}
                    width={72}
                    height={72}
                    className="object-contain drop-shadow-xl"
                    draggable={false}
                  />
                  <span className="text-white text-sm font-medium text-center leading-tight">
                    {app.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
