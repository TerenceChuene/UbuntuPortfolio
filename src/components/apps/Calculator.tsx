"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const buttons = [
  ["C", "±", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [acc, setAcc] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [fresh, setFresh] = useState(true);

  const applyOp = (a: number, b: number, operator: string) => {
    switch (operator) {
      case "+":
        return a + b;
      case "−":
        return a - b;
      case "×":
        return a * b;
      case "÷":
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  };

  const press = (key: string) => {
    if (key === "C") {
      setDisplay("0");
      setAcc(null);
      setOp(null);
      setFresh(true);
      return;
    }
    if (key === "±") {
      setDisplay((d) => (d.startsWith("-") ? d.slice(1) : d === "0" ? d : `-${d}`));
      return;
    }
    if (key === "%") {
      setDisplay((d) => String(Number(d) / 100));
      setFresh(true);
      return;
    }
    if (["+", "−", "×", "÷"].includes(key)) {
      const current = Number(display);
      if (acc !== null && op && !fresh) {
        const result = applyOp(acc, current, op);
        setAcc(result);
        setDisplay(String(result));
      } else {
        setAcc(current);
      }
      setOp(key);
      setFresh(true);
      return;
    }
    if (key === "=") {
      if (acc === null || !op) return;
      const result = applyOp(acc, Number(display), op);
      setDisplay(Number.isFinite(result) ? String(result) : "Error");
      setAcc(null);
      setOp(null);
      setFresh(true);
      return;
    }
    if (key === ".") {
      if (fresh) {
        setDisplay("0.");
        setFresh(false);
        return;
      }
      if (!display.includes(".")) setDisplay(display + ".");
      return;
    }
    if (fresh || display === "0") {
      setDisplay(key);
      setFresh(false);
    } else {
      setDisplay(display + key);
    }
  };

  return (
    <div className="h-full bg-[#2b2b2b] p-3 flex flex-col">
      <div className="flex-1 flex items-end justify-end px-3 py-4 text-4xl font-light text-white tabular-nums break-all">
        {display}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {buttons.flat().map((key) => {
          const isOp = ["÷", "×", "−", "+", "="].includes(key);
          const isWide = key === "0";
          return (
            <button
              key={key + (isWide ? "-wide" : "")}
              type="button"
              onClick={() => press(key)}
              className={cn(
                "h-14 rounded-full text-xl font-medium transition-colors",
                isWide && "col-span-2",
                isOp
                  ? "bg-ubuntu-orange text-white hover:brightness-110"
                  : key === "C" || key === "±" || key === "%"
                    ? "bg-[#6c6c6c] text-white hover:bg-[#7a7a7a]"
                    : "bg-[#4a4a4a] text-white hover:bg-[#5a5a5a]"
              )}
            >
              {key}
            </button>
          );
        })}
      </div>
    </div>
  );
}
