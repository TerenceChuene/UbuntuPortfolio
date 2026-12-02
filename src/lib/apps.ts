import type { WindowType } from "@/hooks/useWindowManager";

export interface AppMeta {
  type: WindowType;
  label: string;
  icon: string;
  description: string;
}

export const APP_ICONS: Record<WindowType | "app-grid", string> = {
  terminal: "/icons/terminal.png",
  files: "/icons/files.png",
  about: "/icons/about.png",
  projects: "/icons/projects.png",
  "system-monitor": "/icons/system-monitor.png",
  calculator: "/icons/calculator.png",
  settings: "/icons/settings.png",
  "app-grid": "/icons/ubuntu-friends.svg",
};

export const DOCK_APPS: {
  id: string;
  label: string;
  type: WindowType | null;
  icon: string;
}[] = [
  {
    id: "show-apps",
    label: "Show Applications",
    type: null,
    icon: APP_ICONS["app-grid"],
  },
  {
    id: "terminal",
    label: "Terminal",
    type: "terminal",
    icon: APP_ICONS.terminal,
  },
  { id: "files", label: "Files", type: "files", icon: APP_ICONS.files },
  { id: "about", label: "About Me", type: "about", icon: APP_ICONS.about },
  {
    id: "projects",
    label: "Projects",
    type: "projects",
    icon: APP_ICONS.projects,
  },
  {
    id: "system-monitor",
    label: "System Monitor",
    type: "system-monitor",
    icon: APP_ICONS["system-monitor"],
  },
  {
    id: "calculator",
    label: "Calculator",
    type: "calculator",
    icon: APP_ICONS.calculator,
  },
  {
    id: "settings",
    label: "Settings",
    type: "settings",
    icon: APP_ICONS.settings,
  },
];

export const APP_GRID: AppMeta[] = [
  {
    type: "terminal",
    label: "Terminal",
    icon: APP_ICONS.terminal,
    description: "Run portfolio commands",
  },
  {
    type: "files",
    label: "Files",
    icon: APP_ICONS.files,
    description: "Browse portfolio folders",
  },
  {
    type: "about",
    label: "About Me",
    icon: APP_ICONS.about,
    description: "Profile and experience",
  },
  {
    type: "projects",
    label: "Projects",
    icon: APP_ICONS.projects,
    description: "Featured work",
  },
  {
    type: "system-monitor",
    label: "System Monitor",
    icon: APP_ICONS["system-monitor"],
    description: "Device vitals",
  },
  {
    type: "calculator",
    label: "Calculator",
    icon: APP_ICONS.calculator,
    description: "Simple calculator",
  },
  {
    type: "settings",
    label: "Settings",
    icon: APP_ICONS.settings,
    description: "Appearance and system",
  },
];

/** Machine details mirrored from the host Ubuntu laptop */
export const MACHINE = {
  hostname: "takashi-ASTON-N82",
  os: "Ubuntu 24.04.4 LTS",
  codename: "Noble Numbat",
  kernel: "7.0.0-42-generic",
  de: "GNOME",
  theme: "Yaru-blue-dark",
  iconTheme: "Yaru-blue",
  cpu: "Intel(R) N100",
  cores: 4,
  memoryGb: 7.5,
  chassis: "laptop",
  vendor: "IDN228",
  model: "ASTON-N82",
} as const;
