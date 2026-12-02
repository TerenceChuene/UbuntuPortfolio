import { portfolio } from "./portfolio";

export interface FileSystemItem {
  name: string;
  type: "file" | "folder";
  path: string;
  size?: string;
  modified?: string;
  content?: string;
}

function experienceContent(): string {
  return portfolio.experience
    .map(
      (job) =>
        `${job.title} | ${job.company}\n${job.location} | ${job.period}\n${job.bullets
          .map((b) => `• ${b}`)
          .join("\n")}`
    )
    .join("\n\n");
}

function projectsContent(): string {
  return portfolio.projects
    .map(
      (p) =>
        `${p.name} — ${p.subtitle}\n${p.tech.join(", ")} | ${p.year}${
          p.context ? ` (${p.context})` : ""
        }\n${p.bullets.map((b) => `• ${b}`).join("\n")}`
    )
    .join("\n\n");
}

function educationContent(): string {
  return portfolio.education
    .map(
      (e) => `${e.degree}\n${e.school} | ${e.period}\n${e.details}`
    )
    .join("\n\n");
}

function skillsContent(): string {
  const s = portfolio.skills;
  return [
    `Languages: ${s.languages.join(", ")}`,
    `Web & Mobile: ${s.webMobile.join(", ")}`,
    `Frameworks: ${s.frameworks.join(", ")}`,
    `Databases & Cloud: ${s.databasesCloud.join(", ")}`,
    `Tools: ${s.tools.join(", ")}`,
    `Practices: ${s.practices.join(", ")}`,
  ].join("\n");
}

function aboutContent(): string {
  return `Name: ${portfolio.name}
Role: ${portfolio.title}
Location: ${portfolio.location}
Availability: ${portfolio.availability}
Experience: ${portfolio.experienceYears} years

${portfolio.summary}

Contact:
Email:    ${portfolio.email}
Phone:    ${portfolio.phone}
GitHub:   ${portfolio.githubLabel}
LinkedIn: ${portfolio.linkedinLabel}`;
}

function contactContent(): string {
  return `Contact Information
═══════════════════

Name:     ${portfolio.name}
Email:    ${portfolio.email}
Phone:    ${portfolio.phone}
Location: ${portfolio.location}

Social Links:
┌────────────────────────────────────────────┐
│ GitHub:   ${portfolio.githubLabel.padEnd(30)}│
│ LinkedIn: ${portfolio.linkedinLabel.padEnd(30)}│
└────────────────────────────────────────────┘

Availability: ${portfolio.availability}
Preferred Contact: Email or LinkedIn`;
}

const H = "/home/takashi";

export const fileContents: Record<string, string> = {
  [`${H}/About/about.txt`]: aboutContent(),
  [`${H}/About/skills.txt`]: skillsContent(),
  [`${H}/About/summary.txt`]: portfolio.summary,
  [`${H}/Experience/experience.txt`]: experienceContent(),
  [`${H}/Experience/hairhub.txt`]: portfolio.experience
    .filter((e) => e.company.includes("HairHub"))
    .map(
      (job) =>
        `${job.title} | ${job.company}\n${job.location} | ${job.period}\n${job.bullets
          .map((b) => `• ${b}`)
          .join("\n")}`
    )
    .join("\n"),
  [`${H}/Experience/ikworx.txt`]: portfolio.experience
    .filter((e) => e.company.includes("IKWorx"))
    .map(
      (job) =>
        `${job.title} | ${job.company}\n${job.location} | ${job.period}\n${job.bullets
          .map((b) => `• ${b}`)
          .join("\n")}`
    )
    .join("\n"),
  [`${H}/Experience/freelance.txt`]: portfolio.experience
    .filter((e) => e.company.includes("Self-Employed"))
    .map(
      (job) =>
        `${job.title} | ${job.company}\n${job.location} | ${job.period}\n${job.bullets
          .map((b) => `• ${b}`)
          .join("\n")}`
    )
    .join("\n"),
  [`${H}/Projects/projects.txt`]: projectsContent(),
  [`${H}/Projects/relearn.md`]: `# ${portfolio.projects[0].name}\n\n${portfolio.projects[0].subtitle}\n\nTech: ${portfolio.projects[0].tech.join(", ")}\nYear: ${portfolio.projects[0].year}\n\n${portfolio.projects[0].bullets.map((b) => `- ${b}`).join("\n")}`,
  [`${H}/Projects/unganaconnect.md`]: `# ${portfolio.projects[1].name}\n\n${portfolio.projects[1].subtitle}\n\nTech: ${portfolio.projects[1].tech.join(", ")}\nYear: ${portfolio.projects[1].year}\n\n${portfolio.projects[1].bullets.map((b) => `- ${b}`).join("\n")}`,
  [`${H}/Education/education.txt`]: educationContent(),
  [`${H}/Contact/contact.txt`]: contactContent(),
  [`${H}/README.md`]: `# Welcome to ${portfolio.name}'s Ubuntu Portfolio

Host: ${portfolio.hostname}
User: ${portfolio.username}

Open the Terminal and try:
  whoami
  cat About/about.txt
  ls Projects
  sudo hire-me
  neofetch

Or explore folders with the Files app.`,
};

export const fileSystem: Record<string, FileSystemItem[]> = {
  [H]: [
    { name: "About", type: "folder", path: `${H}/About`, modified: "2026-02-01" },
    { name: "Experience", type: "folder", path: `${H}/Experience`, modified: "2026-09-01" },
    { name: "Projects", type: "folder", path: `${H}/Projects`, modified: "2025-12-01" },
    { name: "Education", type: "folder", path: `${H}/Education`, modified: "2026-02-01" },
    { name: "Contact", type: "folder", path: `${H}/Contact`, modified: "2026-03-01" },
    { name: "README.md", type: "file", path: `${H}/README.md`, size: "0.4 KB", modified: "2026-03-01" },
  ],
  [`${H}/About`]: [
    { name: "about.txt", type: "file", path: `${H}/About/about.txt`, size: "1.8 KB", modified: "2026-02-01" },
    { name: "skills.txt", type: "file", path: `${H}/About/skills.txt`, size: "0.9 KB", modified: "2026-02-01" },
    { name: "summary.txt", type: "file", path: `${H}/About/summary.txt`, size: "0.7 KB", modified: "2026-02-01" },
  ],
  [`${H}/Experience`]: [
    { name: "experience.txt", type: "file", path: `${H}/Experience/experience.txt`, size: "2.4 KB", modified: "2026-09-01" },
    { name: "hairhub.txt", type: "file", path: `${H}/Experience/hairhub.txt`, size: "0.8 KB", modified: "2025-01-01" },
    { name: "ikworx.txt", type: "file", path: `${H}/Experience/ikworx.txt`, size: "0.7 KB", modified: "2026-09-01" },
    { name: "freelance.txt", type: "file", path: `${H}/Experience/freelance.txt`, size: "0.8 KB", modified: "2026-01-01" },
  ],
  [`${H}/Projects`]: [
    { name: "projects.txt", type: "file", path: `${H}/Projects/projects.txt`, size: "1.2 KB", modified: "2025-12-01" },
    { name: "relearn.md", type: "file", path: `${H}/Projects/relearn.md`, size: "0.6 KB", modified: "2024-11-01" },
    { name: "unganaconnect.md", type: "file", path: `${H}/Projects/unganaconnect.md`, size: "0.6 KB", modified: "2025-06-01" },
  ],
  [`${H}/Education`]: [
    { name: "education.txt", type: "file", path: `${H}/Education/education.txt`, size: "1.1 KB", modified: "2026-02-01" },
  ],
  [`${H}/Contact`]: [
    { name: "contact.txt", type: "file", path: `${H}/Contact/contact.txt`, size: "0.5 KB", modified: "2026-03-01" },
  ],
};

export const HOME = H;

export function resolvePath(cwd: string, input: string): string {
  if (!input || input === ".") return cwd;
  if (input === "~" || input === "~/") return HOME;
  if (input.startsWith("~/")) return `${HOME}/${input.slice(2)}`;
  if (input.startsWith("/")) return input.replace(/\/+$/, "") || "/";

  const parts = [...cwd.split("/").filter(Boolean), ...input.split("/")];
  const stack: string[] = [];
  for (const part of parts) {
    if (part === "." || part === "") continue;
    if (part === "..") stack.pop();
    else stack.push(part);
  }
  return "/" + stack.join("/");
}

export function listDir(path: string): FileSystemItem[] | null {
  const normalized = path === "~" ? HOME : path.replace(/\/+$/, "") || "/";
  if (fileSystem[normalized]) return fileSystem[normalized];
  if (normalized === "/home") {
    return [
      {
        name: "takashi",
        type: "folder",
        path: HOME,
        modified: "2026-03-01",
      },
    ];
  }
  return null;
}

export function readFile(path: string): string | null {
  const normalized = path.replace(/\/+$/, "");
  if (fileContents[normalized]) return fileContents[normalized];
  const alt = resolvePath(HOME, path);
  return fileContents[alt] ?? null;
}
