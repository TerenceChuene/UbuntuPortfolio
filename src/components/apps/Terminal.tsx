"use client";

import { useEffect, useRef, useState } from "react";
import { HOME } from "@/lib/filesystem";
import { prompt, runCommand } from "@/lib/terminal";
import type { WindowType } from "@/hooks/useWindowManager";
import { portfolio } from "@/lib/portfolio";

interface TerminalProps {
  onOpenApp: (type: WindowType) => void;
}

interface Line {
  type: "input" | "output";
  text: string;
  prompt?: string;
}

export default function Terminal({ onOpenApp }: TerminalProps) {
  const [cwd, setCwd] = useState(HOME);
  const [lines, setLines] = useState<Line[]>([
    {
      type: "output",
      text: `Welcome to Ubuntu 24.04 LTS (Portfolio Edition)\n\nLogged in as ${portfolio.username}. Type 'help' to get started.\nTry: whoami · cat About/about.txt · sudo hire-me`,
    },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = (raw: string) => {
    const currentPrompt = prompt(cwd);
    const result = runCommand(raw, cwd, (app) => onOpenApp(app as WindowType));

    if (result.clear) {
      setLines([]);
    } else {
      setLines((prev) => [
        ...prev,
        { type: "input", text: raw, prompt: currentPrompt },
        ...(result.output
          ? [{ type: "output" as const, text: result.output }]
          : []),
      ]);
    }

    setCwd(result.cwd);
    if (raw.trim()) {
      setHistory((h) => [...h, raw]);
    }
    setHistIndex(-1);
    setInput("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      submit(input);
      return;
    }
    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next =
        histIndex < 0 ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(next);
      setInput(history[next]);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIndex < 0) return;
      const next = histIndex + 1;
      if (next >= history.length) {
        setHistIndex(-1);
        setInput("");
      } else {
        setHistIndex(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div
      className="h-full bg-[#300A24] text-[#EEEEEC] font-mono text-[13px] md:text-sm p-3 md:p-4 overflow-auto terminal-scroll"
      onClick={() => inputRef.current?.focus()}
    >
      {lines.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap break-words mb-1">
          {line.type === "input" ? (
            <span>
              <span className="text-[#8AE234]">{line.prompt}</span>{" "}
              <span>{line.text}</span>
            </span>
          ) : (
            <span className="text-[#D3D7CF]">{line.text}</span>
          )}
        </div>
      ))}

      <div className="flex items-center gap-2">
        <span className="text-[#8AE234] shrink-0">{prompt(cwd)}</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="flex-1 bg-transparent outline-none caret-ubuntu-orange text-[#EEEEEC]"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Terminal input"
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
