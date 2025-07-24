import { useState, useCallback } from "react";
import { terminalCommands } from "@/data/terminalCommands";

export interface TerminalEntry {
  id: string;
  type: 'command' | 'output' | 'error';
  content: string;
  timestamp: Date;
}

export function useTerminal() {
  const [history, setHistory] = useState<TerminalEntry[]>([]);

  const addEntry = useCallback((type: TerminalEntry['type'], content: string) => {
    const entry: TerminalEntry = {
      id: `entry_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      content,
      timestamp: new Date(),
    };
    
    setHistory(prev => [...prev, entry]);
  }, []);

  const processCommand = useCallback((command: string) => {
    // Add the command to history
    addEntry('command', command);

    // Parse command
    const parts = command.trim().split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    // Handle special commands
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    // Execute command
    if (terminalCommands[cmd]) {
      try {
        const output = terminalCommands[cmd](args);
        if (output) {
          addEntry('output', output);
        }
      } catch (error) {
        addEntry('error', error instanceof Error ? error.message : 'Command execution failed');
      }
    } else {
      addEntry('error', `bash: ${cmd}: command not found`);
    }
  }, [addEntry]);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    history,
    processCommand,
    clearHistory,
  };
}
