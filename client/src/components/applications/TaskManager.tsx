import { useState, useEffect } from "react";
import { Activity, Cpu, Zap, Clock, RefreshCw } from "lucide-react";

interface ProcessInfo {
  pid: number;
  name: string;
  status: 'running' | 'sleeping' | 'stopped';
  cpu: number;
  memory: number;
  uptime: string;
}

export default function TaskManager() {
  const [processes, setProcesses] = useState<ProcessInfo[]>([]);
  const [sortBy, setSortBy] = useState<'name' | 'cpu' | 'memory'>('cpu');
  const [refreshInterval, setRefreshInterval] = useState<number>(2000);

  const generateProcesses = (): ProcessInfo[] => {
    const processNames = [
      'portfolio-app', 'react-dev-server', 'nodejs', 'chrome-browser',
      'gnome-shell', 'systemd', 'NetworkManager', 'pulseaudio',
      'ubuntu-desktop', 'firefox', 'code-editor', 'terminal'
    ];

    return processNames.map((name, index) => ({
      pid: 1000 + index * 100 + Math.floor(Math.random() * 50),
      name,
      status: Math.random() > 0.1 ? 'running' : (Math.random() > 0.5 ? 'sleeping' : 'stopped') as any,
      cpu: parseFloat((Math.random() * (name === 'portfolio-app' ? 25 : 15)).toFixed(1)),
      memory: parseFloat((Math.random() * (name === 'chrome-browser' ? 500 : 200) + 10).toFixed(1)),
      uptime: `${Math.floor(Math.random() * 24)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`
    }));
  };

  useEffect(() => {
    setProcesses(generateProcesses());
    
    const interval = setInterval(() => {
      setProcesses(prev => prev.map(p => ({
        ...p,
        cpu: parseFloat((p.cpu + (Math.random() - 0.5) * 2).toFixed(1)),
        memory: parseFloat((p.memory + (Math.random() - 0.5) * 10).toFixed(1))
      })).filter(p => p.cpu >= 0 && p.memory >= 0));
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  const sortedProcesses = [...processes].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'cpu':
        return b.cpu - a.cpu;
      case 'memory':
        return b.memory - a.memory;
      default:
        return 0;
    }
  });

  const totalCpu = processes.reduce((sum, p) => sum + p.cpu, 0);
  const totalMemory = processes.reduce((sum, p) => sum + p.memory, 0);
  const runningProcesses = processes.filter(p => p.status === 'running').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-green-600';
      case 'sleeping': return 'text-yellow-600';
      case 'stopped': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const killProcess = (pid: number) => {
    setProcesses(prev => prev.filter(p => p.pid !== pid));
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 bg-gray-50 border-b">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Activity className="text-blue-500" />
            <h1 className="text-xl font-semibold">Task Manager</h1>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e.target.value))}
              className="px-3 py-1 border rounded-md text-sm"
            >
              <option value={1000}>1s</option>
              <option value={2000}>2s</option>
              <option value={5000}>5s</option>
              <option value={10000}>10s</option>
            </select>
            <button 
              onClick={() => setProcesses(generateProcesses())}
              className="flex items-center space-x-1 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              <RefreshCw size={14} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* System Overview */}
        <div className="grid grid-cols-4 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Cpu className="text-green-500" size={16} />
            <div>
              <div className="font-medium">CPU Usage</div>
              <div className="text-gray-600">{totalCpu.toFixed(1)}%</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Zap className="text-purple-500" size={16} />
            <div>
              <div className="font-medium">Memory</div>
              <div className="text-gray-600">{totalMemory.toFixed(0)} MB</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Activity className="text-blue-500" size={16} />
            <div>
              <div className="font-medium">Processes</div>
              <div className="text-gray-600">{processes.length}</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="text-orange-500" size={16} />
            <div>
              <div className="font-medium">Running</div>
              <div className="text-gray-600">{runningProcesses}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Process List */}
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-4 py-2 text-left">PID</th>
              <th 
                className="px-4 py-2 text-left cursor-pointer hover:bg-gray-100"
                onClick={() => setSortBy('name')}
              >
                Process Name {sortBy === 'name' && '↓'}
              </th>
              <th className="px-4 py-2 text-left">Status</th>
              <th 
                className="px-4 py-2 text-left cursor-pointer hover:bg-gray-100"
                onClick={() => setSortBy('cpu')}
              >
                CPU % {sortBy === 'cpu' && '↓'}
              </th>
              <th 
                className="px-4 py-2 text-left cursor-pointer hover:bg-gray-100"
                onClick={() => setSortBy('memory')}
              >
                Memory (MB) {sortBy === 'memory' && '↓'}
              </th>
              <th className="px-4 py-2 text-left">Uptime</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedProcesses.map((process) => (
              <tr key={process.pid} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2 font-mono text-sm">{process.pid}</td>
                <td className="px-4 py-2 font-medium">{process.name}</td>
                <td className="px-4 py-2">
                  <span className={`capitalize ${getStatusColor(process.status)}`}>
                    {process.status}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono">{process.cpu}%</span>
                    <div className="w-12 h-2 bg-gray-200 rounded-full">
                      <div 
                        className="h-2 bg-blue-500 rounded-full"
                        style={{ width: `${Math.min(process.cpu, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-2 font-mono">{process.memory}</td>
                <td className="px-4 py-2 font-mono text-sm">{process.uptime}</td>
                <td className="px-4 py-2">
                  <button 
                    onClick={() => killProcess(process.pid)}
                    className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                    disabled={process.name === 'portfolio-app'}
                    title={process.name === 'portfolio-app' ? 'Cannot kill main process' : 'Kill process'}
                  >
                    Kill
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {processes.length === 0 && (
          <div className="flex items-center justify-center h-32 text-gray-500">
            <div className="text-center">
              <Activity size={48} className="mx-auto mb-2 opacity-50" />
              <div>No processes running</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}