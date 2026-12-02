"use client";

import Image from "next/image";
import { useMemo } from "react";
import { Cpu, HardDrive, Wifi, Battery } from "lucide-react";
import { useSystemInfo } from "@/hooks/useSystemInfo";
import { MACHINE } from "@/lib/apps";
import { portfolio } from "@/lib/portfolio";

function Bar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2 rounded-full bg-black/10 overflow-hidden">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export default function SystemMonitor() {
  const info = useSystemInfo();

  const processes = useMemo(
    () => [
      { name: "gnome-shell", cpu: 4.2, mem: 180 },
      { name: "mutter", cpu: 2.1, mem: 96 },
      { name: "portfolio-desktop", cpu: 12.5, mem: 240 },
      { name: "gnome-terminal", cpu: 1.1, mem: 48 },
      { name: "nautilus", cpu: 0.6, mem: 72 },
      { name: `${portfolio.username}-skills`, cpu: 2.4, mem: 96 },
      { name: "next-runtime", cpu: 6.3, mem: 210 },
      { name: "Xwayland", cpu: 1.8, mem: 64 },
    ],
    []
  );

  return (
    <div className="h-full overflow-auto bg-[#f5f4f2] p-4 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <Image
          src="/icons/system-monitor.png"
          alt=""
          width={40}
          height={40}
          className="object-contain"
        />
        <div>
          <h1 className="font-semibold text-gray-900">System Monitor</h1>
          <p className="text-sm text-gray-600">
            {MACHINE.hostname} · {MACHINE.os}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-white border border-black/5">
          <div className="flex items-center gap-2 mb-3 text-sm font-medium">
            <Cpu size={16} className="text-[#3584e4]" />
            CPU
          </div>
          <div className="text-lg font-bold">
            {MACHINE.cpu}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {info.device.hardwareConcurrency || MACHINE.cores} cores · laptop
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-black/5">
          <div className="flex items-center gap-2 mb-3 text-sm font-medium">
            <HardDrive size={16} className="text-sky-600" />
            Memory
          </div>
          <div className="text-2xl font-bold tabular-nums mb-2">
            {info.memory.percentage}%
          </div>
          <Bar value={info.memory.percentage} color="bg-sky-500" />
          <p className="text-xs text-gray-500 mt-2">
            {info.memory.used.toFixed(1)} / {info.memory.total.toFixed(1)} GB
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-black/5">
          <div className="flex items-center gap-2 mb-3 text-sm font-medium">
            <Battery size={16} className="text-emerald-600" />
            Battery
          </div>
          <div className="text-2xl font-bold tabular-nums mb-2">
            {Math.round(info.battery.level * 100)}%
          </div>
          <Bar
            value={info.battery.level * 100}
            color={info.battery.charging ? "bg-emerald-500" : "bg-ubuntu-orange"}
          />
          <p className="text-xs text-gray-500 mt-2">
            {info.battery.charging ? "Charging" : "On battery"}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-black/5">
          <div className="flex items-center gap-2 mb-3 text-sm font-medium">
            <Wifi size={16} className="text-violet-600" />
            Network
          </div>
          <div className="text-2xl font-bold">
            {info.network.online ? "Online" : "Offline"}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {info.network.effectiveType.toUpperCase()} · {info.screen.width}×
            {info.screen.height}
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-black/5 overflow-hidden">
        <div className="px-4 py-3 border-b border-black/5 font-medium text-sm">
          Processes
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 bg-black/[0.02]">
              <tr>
                <th className="px-4 py-2 font-medium">Process</th>
                <th className="px-4 py-2 font-medium">CPU %</th>
                <th className="px-4 py-2 font-medium">Memory</th>
              </tr>
            </thead>
            <tbody>
              {processes.map((p) => (
                <tr key={p.name} className="border-t border-black/5">
                  <td className="px-4 py-2 font-mono text-xs md:text-sm">
                    {p.name}
                  </td>
                  <td className="px-4 py-2 tabular-nums">{p.cpu.toFixed(1)}</td>
                  <td className="px-4 py-2 tabular-nums">{p.mem} MB</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
