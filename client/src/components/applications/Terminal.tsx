import { useState, useRef, useEffect } from "react";
import { useTerminal } from "@/hooks/useTerminal";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Terminal() {
  const { history, processCommand } = useTerminal();
  const [currentInput, setCurrentInput] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Cursor blinking effect
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Focus input when terminal is clicked
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Auto-scroll to bottom when new content is added
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const command = currentInput.trim();
      if (command) {
        processCommand(command);
      }
      setCurrentInput("");
    }
  };

  return (
    <div 
      className={`flex-1 bg-black text-green-400 font-mono ${isMobile ? 'text-xs p-2' : 'text-sm p-4'} overflow-auto cursor-text`}
      onClick={() => inputRef.current?.focus()}
    >
      <div className={`${isMobile ? 'mb-1 text-xs' : 'mb-2'} text-green-300`}>Welcome to Ubuntu 24.04.1 LTS (Portfolio Edition)</div>
      <div className={`${isMobile ? 'mb-2 text-xs' : 'mb-4'} text-green-300`}>Type 'help' for available commands</div>
      
      <div ref={outputRef} className="space-y-1">
        {history.map((entry, index) => (
          <div key={index}>
            {entry.type === 'command' && (
              <div className="flex items-center text-green-400">
                <span className="text-green-400">user@portfolio:~$ </span>
                <span className="ml-1">{entry.content}</span>
              </div>
            )}
            {entry.type === 'output' && (
              <div className="whitespace-pre-wrap text-green-300 ml-0">
                {entry.content}
              </div>
            )}
            {entry.type === 'error' && (
              <div className="whitespace-pre-wrap text-red-400 ml-0">
                {entry.content}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Current input line */}
      <div className={`flex items-center text-green-400 ${isMobile ? 'mt-1' : 'mt-2'}`}>
        <span className={`text-green-400 ${isMobile ? 'text-xs' : ''}`}>user@portfolio:~$ </span>
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className={`flex-1 bg-transparent outline-none text-green-400 ml-1 ${isMobile ? 'text-xs' : ''}`}
          autoComplete="off"
          spellCheck="false"
        />
        <span className={`ml-0 ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity ${isMobile ? 'text-xs' : ''}`}>
          █
        </span>
      </div>
    </div>
  );
}
