export const portfolio = {
  name: "Madimetja Terence Chuene",
  shortName: "Madimetja",
  username: "takashi",
  hostname: "takashi-ASTON-N82",
  title: "Software Developer",
  location: "Pretoria, South Africa",
  availability: "Open to Hybrid & Relocation",
  phone: "+27 68 078 3232",
  email: "madimetjaterencechuene@gmail.com",
  linkedin: "https://linkedin.com/in/madimetja-chuene",
  linkedinLabel: "linkedin.com/in/madimetja-chuene",
  github: "https://github.com/TerenceChuene",
  githubLabel: "github.com/TerenceChuene",
  experienceYears: "3+",
  summary:
    "Full-stack Software Developer with 3+ years of experience building and deploying web and mobile applications with React, Next.js, Node.js, Firebase and .NET. Delivered a startup MVP under tight timelines, improved site performance and accessibility, and works closely with stakeholders and agile teams to turn requirements into scalable solutions. Currently completing a BSc Honours in Computing (AI/ML specialisation) at UNISA.",
  skills: {
    languages: ["C#", "Kotlin", "Python", "JavaScript", "SQL"],
    webMobile: [
      "React",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Node.js",
      "REST APIs",
    ],
    frameworks: [".NET", "Django", "Spring Boot", "Next.js"],
    databasesCloud: [
      "Firebase (Auth, Firestore, Cloud Functions)",
      "Supabase",
      "MongoDB",
      "PostgreSQL",
      "Microsoft Azure",
      "AWS",
    ],
    tools: ["Git", "Docker", "CI/CD", "VS Code"],
    practices: ["Agile/Scrum", "ITIL Fundamentals"],
  },
  experience: [
    {
      title: "Software Developer",
      company: "HairHub (Startup)",
      location: "Remote / Polokwane",
      period: "Jan 2024 – Jan 2025",
      bullets: [
        "Built and deployed the MVP of an online hair-service marketplace connecting clients with professional stylists and beauty businesses.",
        "Developed a responsive, mobile-friendly frontend with React, Redux, Tailwind CSS and Firebase Authentication.",
        "Integrated Firebase Firestore, Supabase and Cloud Functions for real-time data sync and secure user interactions.",
      ],
    },
    {
      title: "Software Development Intern",
      company: "IKWorx",
      location: "Pretoria",
      period: "Sep 2026 – Dec 2026",
      bullets: [
        "Collaborate within an Agile engineering environment to build, test and debug software solutions using C#, Python, SQL and Git.",
        "Translate functional business requirements into technical specifications, structured database schemas and system workflows.",
        "Produce technical documentation and assist with environment configuration, code reviews and sprint deliverables across internal projects.",
      ],
    },
    {
      title: "Freelance Web Developer",
      company: "Self-Employed",
      location: "Remote",
      period: "Jan 2022 – Present",
      bullets: [
        "Design and deliver custom websites and web apps for startups, small businesses and individuals across multiple industries.",
        "Develop RESTful APIs and backend services with Node.js, Express.js and Firebase, including real-time databases and secure authentication.",
        "Integrate third-party APIs including Twilio WhatsApp, Google Maps and Firebase Cloud Messaging.",
      ],
    },
  ],
  projects: [
    {
      name: "Relearn",
      subtitle: "AI Student Assistance Platform",
      tech: ["Next.js", "MongoDB", "ChatGPT API"],
      year: "2024",
      context: "Hackathon",
      bullets: [
        "Built an AI tutoring platform giving students personalised academic support and progress feedback.",
        "Created a performance dashboard that highlights weak subjects and generates tailored study recommendations.",
      ],
    },
    {
      name: "UnganaConnect",
      subtitle: "Multi-Role Education Portal",
      tech: ["Firebase Auth", "Firestore"],
      year: "2025",
      context: "Education",
      bullets: [
        "Built a role-based portal for teachers, students and administrators with real-time cross-device updates.",
        "Implemented CRUD for assignments, announcements and profiles with a mobile-first design for low-infrastructure schools.",
      ],
    },
  ],
  education: [
    {
      degree: "Honours Degree, BSc in Computing",
      school: "University of South Africa (UNISA)",
      period: "Feb 2026 – Current",
      details:
        "Specialising in Artificial Intelligence and Machine Learning.",
    },
    {
      degree: "Advanced Diploma, IT Application Development",
      school: "Rosebank College",
      period: "Feb 2025 – Dec 2025",
      details:
        "Cloud computing, DevOps, microservices, secure API design, AI integration. Capstone: AI-driven educational platform.",
    },
    {
      degree: "Diploma, IT Software Development",
      school: "Rosebank College",
      period: "Feb 2022 – Dec 2024",
      details:
        "Object-oriented programming, databases, full-stack and agile team projects in Java, C#, JavaScript and SQL.",
    },
  ],
  fortunes: [
    "The best code is the code that ships.",
    "Talk is cheap. Show me the pull request.",
    "There is no place like ~/",
    "sudo make me a sandwich — permission granted.",
    "Your next great commit starts with curiosity.",
    "Ubuntu: I am because we are.",
  ],
} as const;

export type Portfolio = typeof portfolio;

export function allSkillsFlat(): string[] {
  const s = portfolio.skills;
  return [
    ...s.languages,
    ...s.webMobile,
    ...s.frameworks,
    ...s.databasesCloud,
    ...s.tools,
    ...s.practices,
  ];
}
