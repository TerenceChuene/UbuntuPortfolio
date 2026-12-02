import { MACHINE } from "./apps";
import { portfolio } from "./portfolio";
import {
  HOME,
  listDir,
  readFile,
  resolvePath,
  type FileSystemItem,
} from "./filesystem";

export type OpenAppHandler = (app: string) => void;

function formatListing(items: FileSystemItem[]): string {
  return items
    .map((item) => {
      const name = item.type === "folder" ? `${item.name}/` : item.name;
      return name.padEnd(22);
    })
    .reduce((acc, name, i) => {
      const sep = (i + 1) % 3 === 0 ? "\n" : "";
      return acc + name + sep;
    }, "")
    .trimEnd();
}

function cowsay(text: string): string {
  const msg = text || "Moo!";
  const border = "-".repeat(Math.min(msg.length + 2, 40));
  return ` ${border}
< ${msg.slice(0, 38)} >
 ${border}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`;
}

export function runCommand(
  raw: string,
  cwd: string,
  onOpenApp?: OpenAppHandler
): { output: string; cwd: string; clear?: boolean } {
  const trimmed = raw.trim();
  if (!trimmed) return { output: "", cwd };

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0];
  const args = parts.slice(1);

  switch (cmd) {
    case "help":
      return {
        cwd,
        output: `Available commands:
  help              Show this help
  ls [path]         List files and directories
  cd [path]         Change directory
  cat <file>        Display file contents
  pwd               Print working directory
  whoami            Show current user
  date              Show current date/time
  uname [-a]        System information
  clear             Clear the terminal
  open <app>        Open an app (about|files|projects|monitor|settings|calculator)
  neofetch          Display system summary
  fortune           Random developer fortune
  cowsay [text]     Make a cow say something

Portfolio shortcuts:
  cat About/about.txt
  ls Projects
  cat Contact/contact.txt

Easter eggs:
  sudo hire-me
  sudo apt install madimetja`,
      };

    case "pwd":
      return { cwd, output: cwd };

    case "whoami":
      return { cwd, output: portfolio.username };

    case "date":
      return { cwd, output: new Date().toString() };

    case "uname":
      return {
        cwd,
        output: args.includes("-a")
          ? `Linux ${MACHINE.hostname} ${MACHINE.kernel} #42-Ubuntu SMP PREEMPT_DYNAMIC x86_64 GNU/Linux`
          : "Linux",
      };

    case "clear":
      return { cwd, output: "", clear: true };

    case "cd": {
      const target = resolvePath(cwd, args[0] || "~");
      if (target === HOME || listDir(target)) {
        return { cwd: target === "/home" ? "/home" : target, output: "" };
      }
      const asFile = readFile(target);
      if (asFile !== null) {
        return { cwd, output: `bash: cd: ${args[0]}: Not a directory` };
      }
      return {
        cwd,
        output: `bash: cd: ${args[0] || ""}: No such file or directory`,
      };
    }

    case "ls": {
      const target = resolvePath(cwd, args[0] || ".");
      const items = listDir(target);
      if (items) return { cwd, output: formatListing(items) };
      if (readFile(target) !== null) {
        return { cwd, output: target.split("/").pop() || target };
      }
      return {
        cwd,
        output: `ls: cannot access '${args[0]}': No such file or directory`,
      };
    }

    case "cat": {
      if (!args[0]) return { cwd, output: "cat: missing file operand" };
      const target = resolvePath(cwd, args[0]);
      const content = readFile(target);
      if (content !== null) return { cwd, output: content };
      if (listDir(target)) {
        return { cwd, output: `cat: ${args[0]}: Is a directory` };
      }
      return {
        cwd,
        output: `cat: ${args[0]}: No such file or directory`,
      };
    }

    case "open": {
      const app = (args[0] || "").toLowerCase();
      const map: Record<string, string> = {
        about: "about",
        files: "files",
        projects: "projects",
        monitor: "system-monitor",
        "system-monitor": "system-monitor",
        settings: "settings",
        calculator: "calculator",
        terminal: "terminal",
      };
      if (map[app] && onOpenApp) {
        onOpenApp(map[app]);
        return { cwd, output: `Opening ${app}...` };
      }
      return {
        cwd,
        output: `open: unknown app '${args[0] || ""}'. Try: about, files, projects, monitor, settings, calculator`,
      };
    }

    case "neofetch":
      return {
        cwd,
        output: `            .-/+oossssoo+/-.
        \`:+ssssssssssssssssss+:\`
      -+ssssssssssssssssssyyssss+-
    .ossssssssssssssssss${portfolio.username}@${MACHINE.hostname}
   /ssssssssssshdmmNNmmyNMmmso\\   ---------------
  +ssssssssshmydMMMMMMMNddddyso\\  OS: ${MACHINE.os}
 /sssssssshNMMMyhhyyyyhmNMMMNhss/ Host: ${MACHINE.vendor} ${MACHINE.model}
.ssssssssdMMMNhsssssssssshNMMMdss. Kernel: ${MACHINE.kernel}
+sssshhhyNMMNyssssssssssssyNMMMyss Uptime: ${portfolio.experienceYears} years coding
ossyNMMMNyMMhsssssssssssssshmmmhss Shell: bash 5.2.21
+sssssyNMMNdsshNMMMNdyssssssshNMMMy Resolution: ${typeof window !== "undefined" ? `${window.innerWidth}x${window.innerHeight}` : "1366x768"}
.ssssssssdMMNhsssssssssssshNMMMdss. DE: ${MACHINE.de}
 /sssssshNMMMyhhyyyyhdNMMMNhss/   WM: Mutter (portfolio shell)
  +sssssssssdmydMMMMMMMMddddyso/  Theme: ${MACHINE.theme}
   \\ssssssssssshdmNNNNmyNMmmso/   Icons: ${MACHINE.iconTheme}
    -+sssssssssssssssssyyyssss+-  Terminal: gnome-terminal
      -+ssssssssssssssssssyys+-   CPU: ${MACHINE.cpu} (${MACHINE.cores})
        \`:+ssssssssssssssssss+:\`  Memory: ${MACHINE.memoryGb}Gi
            .-/+oossssoo+/-.

${portfolio.name} — ${portfolio.title}`,
      };

    case "fortune": {
      const list = portfolio.fortunes;
      const pick = list[Math.floor(Math.random() * list.length)];
      return { cwd, output: pick };
    }

    case "cowsay":
      return { cwd, output: cowsay(args.join(" ")) };

    case "sudo": {
      const sub = args.join(" ");
      if (sub === "hire-me" || sub.startsWith("hire-me")) {
        return {
          cwd,
          output: `[sudo] password for ${portfolio.username}: ********

Hiring protocol initiated...
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Candidate:  ${portfolio.name}
Role:       ${portfolio.title}
Location:   ${portfolio.location}
Status:     ${portfolio.availability}

Strengths detected:
  ✓ Full-stack delivery (React, Next.js, Node.js, .NET)
  ✓ Startup MVP shipped (HairHub)
  ✓ Cloud & realtime (Firebase, Supabase)
  ✓ AI/ML studies in progress (UNISA Honours)

Next step: email ${portfolio.email}
Or LinkedIn: ${portfolio.linkedinLabel}

Access granted. Welcome aboard. 🚀`,
        };
      }
      if (sub === "apt install madimetja" || sub === "apt-get install madimetja") {
        return {
          cwd,
          output: `Reading package lists... Done
Building dependency tree... Done
The following NEW packages will be installed:
  madimetja-chuene
0 upgraded, 1 newly installed.
Unpacking madimetja-chuene (${portfolio.experienceYears}.0) ...
Setting up madimetja-chuene ...
Developer installed successfully.
Run 'whoami' or 'open about' to verify.`,
        };
      }
      return {
        cwd,
        output: `sudo: ${args[0] || ""}: command not found`,
      };
    }

    case "echo":
      return { cwd, output: args.join(" ") };

    case "history":
      return {
        cwd,
        output: "  1  help\n  2  whoami\n  3  cat About/about.txt\n  4  sudo hire-me",
      };

    default:
      return {
        cwd,
        output: `bash: ${cmd}: command not found\nType 'help' for available commands.`,
      };
  }
}

export function prompt(cwd: string): string {
  const short =
    cwd === HOME ? "~" : cwd.startsWith(HOME + "/") ? "~" + cwd.slice(HOME.length) : cwd;
  return `${portfolio.username}@${portfolio.hostname}:${short}$`;
}
