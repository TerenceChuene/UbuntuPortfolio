"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import {
  HOME,
  fileSystem,
  listDir,
  readFile,
  type FileSystemItem,
} from "@/lib/filesystem";
import { cn } from "@/lib/utils";

export default function Files() {
  const [path, setPath] = useState(HOME);
  const [history, setHistory] = useState<string[]>([HOME]);
  const [histIndex, setHistIndex] = useState(0);
  const [selected, setSelected] = useState<FileSystemItem | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const items = useMemo(() => listDir(path) || [], [path]);

  const breadcrumbs = useMemo(() => {
    const crumbs: { label: string; path: string }[] = [];
    if (path.startsWith(HOME) || path === HOME) {
      crumbs.push({ label: "Home", path: HOME });
      const rest = path.slice(HOME.length).split("/").filter(Boolean);
      let acc = HOME;
      for (const part of rest) {
        acc = `${acc}/${part}`;
        crumbs.push({ label: part, path: acc });
      }
      return crumbs;
    }
    const parts = path.split("/").filter(Boolean);
    return parts.map((label, i) => ({
      label,
      path: "/" + parts.slice(0, i + 1).join("/"),
    }));
  }, [path]);

  const navigate = (next: string) => {
    setPath(next);
    setSelected(null);
    setPreview(null);
    setHistory((h) => [...h.slice(0, histIndex + 1), next]);
    setHistIndex((i) => i + 1);
  };

  const goBack = () => {
    if (histIndex <= 0) return;
    const next = history[histIndex - 1];
    setHistIndex((i) => i - 1);
    setPath(next);
    setSelected(null);
    setPreview(null);
  };

  const goForward = () => {
    if (histIndex >= history.length - 1) return;
    const next = history[histIndex + 1];
    setHistIndex((i) => i + 1);
    setPath(next);
    setSelected(null);
    setPreview(null);
  };

  const openItem = (item: FileSystemItem) => {
    if (item.type === "folder") {
      navigate(item.path);
      return;
    }
    setSelected(item);
    setPreview(readFile(item.path));
  };

  const sidebar = Object.keys(fileSystem)
    .filter((p) => p.split("/").length === 4 && p.startsWith(HOME + "/"))
    .map((p) => ({
      name: p.split("/").pop()!,
      path: p,
    }));

  return (
    <div className="h-full flex flex-col md:flex-row bg-[#f6f5f4]">
      <aside className="hidden md:flex w-52 flex-col border-r border-black/10 bg-[#ebe9e6] p-3 gap-1">
        <button
          type="button"
          onClick={() => navigate(HOME)}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left",
            path === HOME
              ? "bg-[#3584e4]/15 text-[#1a5fb4]"
              : "hover:bg-black/5"
          )}
        >
          <Image src="/icons/home.png" alt="" width={20} height={20} />
          Home
        </button>
        {sidebar.map((s) => (
          <button
            key={s.path}
            type="button"
            onClick={() => navigate(s.path)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left",
              path === s.path
                ? "bg-[#3584e4]/15 text-[#1a5fb4]"
                : "hover:bg-black/5"
            )}
          >
            <Image src="/icons/folder.png" alt="" width={20} height={20} />
            {s.name}
          </button>
        ))}
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center gap-2 px-3 py-2 border-b border-black/10 bg-white">
          <button
            type="button"
            onClick={goBack}
            disabled={histIndex <= 0}
            className="p-1.5 rounded hover:bg-black/5 disabled:opacity-30"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={goForward}
            disabled={histIndex >= history.length - 1}
            className="p-1.5 rounded hover:bg-black/5 disabled:opacity-30"
          >
            <ArrowRight size={16} />
          </button>
          <div className="flex-1 flex items-center gap-1 overflow-x-auto text-sm px-2 py-1 rounded-md bg-[#f0eeeb]">
            {breadcrumbs.map((c, i) => (
              <span key={c.path} className="flex items-center gap-1 shrink-0">
                {i > 0 && <ChevronRight size={14} className="text-black/40" />}
                <button
                  type="button"
                  onClick={() => navigate(c.path)}
                  className="hover:underline"
                >
                  {c.label}
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-auto p-3 md:p-4">
          {preview !== null && selected ? (
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-3 gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Image
                    src="/icons/file-text.png"
                    alt=""
                    width={22}
                    height={22}
                  />
                  <h3 className="font-medium truncate">{selected.name}</h3>
                </div>
                <button
                  type="button"
                  className="text-sm text-[#1a5fb4] hover:underline shrink-0"
                  onClick={() => {
                    setPreview(null);
                    setSelected(null);
                  }}
                >
                  Back to folder
                </button>
              </div>
              <pre className="flex-1 overflow-auto whitespace-pre-wrap text-sm bg-white border border-black/10 rounded-lg p-4 font-mono text-gray-800">
                {preview}
              </pre>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {items.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onDoubleClick={() => openItem(item)}
                  onClick={() => {
                    if (item.type === "folder") {
                      openItem(item);
                      return;
                    }
                    setSelected(item);
                    setPreview(readFile(item.path));
                  }}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-xl text-center hover:bg-black/5",
                    selected?.path === item.path &&
                      "bg-[#3584e4]/12 ring-1 ring-[#3584e4]/35"
                  )}
                >
                  <Image
                    src={
                      item.type === "folder"
                        ? "/icons/folder.png"
                        : "/icons/file-text.png"
                    }
                    alt=""
                    width={48}
                    height={48}
                    className="object-contain drop-shadow-sm"
                  />
                  <span className="text-xs md:text-sm break-all leading-tight">
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
