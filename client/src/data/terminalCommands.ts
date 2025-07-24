export const terminalCommands: Record<string, (args: string[]) => string> = {
  help: () => `Available commands:
  help          - Show this help message
  ls [path]     - List files and directories
  cat <file>    - Display file contents
  pwd           - Show current directory
  whoami        - Show current user
  date          - Show current date and time
  uname         - Show system information
  clear         - Clear terminal (use Ctrl+L or clear command)
  
Portfolio-specific commands:
  cat about.txt - Show about me information
  ls projects   - List project files
  open <file>   - Open file (simulated)
  
Easter eggs:
  sudo hire-me  - Special hiring command
  sudo apt install you - Install developer
  cowsay <text> - Make a cow say something
  fortune       - Display a random fortune`,

  ls: (args) => {
    const path = args[0] || '';
    
    if (path === 'projects' || path === '/projects') {
      return `portfolio-site/     react-todo-app/     weather-dashboard/
e-commerce-api/     mobile-expense-tracker/     blog-engine/`;
    } else if (path === '') {
      return `about.txt    resume.pdf    projects/    contact.form
media/       Desktop/      Documents/   Downloads/
.bashrc      .profile      .gitconfig   .ssh/`;
    } else {
      return `ls: cannot access '${path}': No such file or directory`;
    }
  },

  cat: (args) => {
    const file = args[0];
    
    if (file === 'about.txt' || file === '/about.txt') {
      return `Name: John Developer
Role: Full Stack Developer & Ubuntu Enthusiast
Location: San Francisco, CA
Experience: 5+ years

Skills:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Frontend: React, Vue.js, HTML5, CSS3, JavaScript, TypeScript
Backend:  Node.js, Python, Express, Django, FastAPI
Database: PostgreSQL, MongoDB, Redis, MySQL
DevOps:   Docker, Kubernetes, CI/CD, AWS, Azure
OS:       Ubuntu Linux (daily driver for 8+ years)
Tools:    Git, VSCode, Terminal, Figma

About:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Passionate about open source technologies and creating
user-friendly interfaces that make technology accessible
to everyone. Love contributing to the Ubuntu community
and helping others discover the power of Linux.

When I'm not coding, you can find me:
• Contributing to open-source projects
• Writing technical blog posts
• Learning new technologies
• Helping in developer communities
• Exploring Ubuntu's latest features

Contact:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Email:    john@example.com
GitHub:   github.com/johndeveloper
LinkedIn: linkedin.com/in/johndeveloper`;
    } else if (file === 'resume.pdf') {
      return `cat: resume.pdf: Is a binary file (use 'open resume.pdf' to view)`;
    } else if (file === 'contact.form') {
      return `Contact Information
═══════════════════

Name: John Developer
Email: john@example.com
Phone: +1 (555) 123-4567
Location: San Francisco, CA

Social Links:
┌─────────────────────────────────────┐
│ GitHub:   github.com/johndeveloper  │
│ LinkedIn: linkedin.com/in/john      │
│ Twitter:  @johndeveloper            │
│ Website:  johndeveloper.dev         │
└─────────────────────────────────────┘

Availability: Open to new opportunities
Preferred Contact: Email or LinkedIn`;
    } else {
      return `cat: ${file}: No such file or directory`;
    }
  },

  pwd: () => '/home/user',

  whoami: () => 'user',

  date: () => new Date().toString(),

  uname: (args) => {
    if (args.includes('-a')) {
      return 'Linux portfolio 5.15.0-91-generic #101-Ubuntu SMP Tue Nov 14 13:30:08 UTC 2023 x86_64 x86_64 x86_64 GNU/Linux';
    }
    return 'Linux';
  },

  open: (args) => {
    const file = args[0];
    
    if (file === 'contact.form') {
      return `Opening contact form...
✓ Contact information loaded
✓ Email client ready
✓ Form data validated

You can reach out via:
• Email: john@example.com
• LinkedIn: linkedin.com/in/johndeveloper
• GitHub: github.com/johndeveloper

Feel free to connect!`;
    } else if (file === 'resume.pdf') {
      return `Opening resume.pdf...

📄 RESUME - John Developer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Full Stack Developer | 5+ Years Experience
San Francisco, CA | john@example.com

🎯 SUMMARY
Passionate full-stack developer with expertise in
modern web technologies and open-source solutions.

💼 EXPERIENCE
• Senior Full Stack Developer @ Tech Solutions Inc. (2020-Present)
• Full Stack Developer @ Digital Innovation Co. (2018-2020)  
• Junior Developer @ StartUp Ventures (2016-2018)

🛠️ SKILLS
React • Node.js • Python • PostgreSQL • Docker • Ubuntu

📧 Contact me for the full PDF version!`;
    } else {
      return `open: ${file}: No such file or directory or application`;
    }
  },

  sudo: (args) => {
    const command = args.join(' ');
    
    if (command.includes('hire-me')) {
      return `🔐 SUDO ACCESS GRANTED 🔐

Executing hire-me protocol...
[████████████████████████████████████████████████] 100%

┌─────────────────────────────────────────────────────────┐
│                    🎉 HIRING SYSTEM 🎉                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ✅ Candidate Evaluation: EXCELLENT                     │
│  ✅ Technical Skills: VERIFIED & UP-TO-DATE            │
│  ✅ Cultural Fit: PERFECT MATCH                         │
│  ✅ Ubuntu Enthusiasm: MAXIMUM LEVEL DETECTED           │
│  ✅ Portfolio Quality: OUTSTANDING                      │
│  ✅ Communication: CLEAR & PROFESSIONAL                 │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  🚀 RECOMMENDATION: HIRE IMMEDIATELY                    │
│                                                         │
│  This developer demonstrates:                           │
│  • Solid technical foundation                           │
│  • Creative problem-solving skills                     │
│  • Passion for clean, maintainable code                │
│  • Strong Linux/Ubuntu expertise                       │
│  • Modern development practices                        │
│                                                         │
│  Contact: john@example.com                              │
│  Schedule interview ASAP!                               │
│                                                         │
└─────────────────────────────────────────────────────────┘

Remember: With great power comes great responsibility...
and great job opportunities! 🌟

[sudo] password for user: ******* (automatically granted)`;
    } else if (command.includes('apt install you')) {
      return `Reading package lists... Done
Building dependency tree... Done
Reading state information... Done

The following NEW packages will be installed:
  amazing-developer talented-coder ubuntu-enthusiast creative-problem-solver
0 upgraded, 4 newly installed, 0 to remove and 0 not upgraded.
Need to get 0 B/∞ GB of archives.
After this operation, ∞ GB of additional disk space will be used.

Do you want to continue? [Y/n] Y

(Reading database ... 500000 files and directories currently installed.)
Preparing to unpack .../amazing-developer_5.0_all.deb ...

Unpacking amazing-developer (5.0) ...
Setting up amazing-developer (5.0) ...

┌─────────────────────────────────────────────────────────┐
│                                                         │
│  🎊 INSTALLATION COMPLETE! 🎊                           │
│                                                         │
│  Successfully installed:                                │
│  ✓ amazing-developer (5.0) - Core package              │
│  ✓ talented-coder (2.1) - Dependency                   │
│  ✓ ubuntu-enthusiast (8.0) - Recommended               │
│  ✓ creative-problem-solver (3.5) - Bonus feature       │
│                                                         │
│  Developer is now ready for deployment! 🚀             │
│                                                         │
│  To activate, run: source /opt/hiring/john-developer   │
│  For support: john@example.com                         │
│                                                         │
└─────────────────────────────────────────────────────────┘

Processing triggers for hire-manager (2024.1-1ubuntu1) ...
Processing triggers for team-builder (1.0-0ubuntu2) ...

Installation complete! You now have access to:
• 5+ years of development experience
• Modern web technology expertise  
• Open-source contribution history
• Ubuntu Linux daily-driver skills
• Excellent problem-solving abilities

Run 'developer --version' to see capabilities.`;
    } else {
      return `sudo: ${command}: command not found`;
    }
  },

  cowsay: (args) => {
    const text = args.join(' ') || 'Hello from Ubuntu!';
    const border = '─'.repeat(text.length + 2);
    
    return ` ${border}
< ${text} >
 ${border}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`;
  },

  fortune: () => {
    const fortunes = [
      "The best way to predict the future is to invent it. - Alan Kay",
      "Code is like humor. When you have to explain it, it's bad. - Cory House", 
      "First, solve the problem. Then, write the code. - John Johnson",
      "Experience is the name everyone gives to their mistakes. - Oscar Wilde",
      "In order to be irreplaceable, one must always be different. - Coco Chanel",
      "The only way to do great work is to love what you do. - Steve Jobs",
      "Talk is cheap. Show me the code. - Linus Torvalds",
      "Ubuntu: I am what I am because of who we all are. - Ubuntu Philosophy"
    ];
    
    return fortunes[Math.floor(Math.random() * fortunes.length)];
  },

  echo: (args) => args.join(' '),

  history: () => `  1  ls
  2  cat about.txt  
  3  ls projects
  4  sudo hire-me
  5  help
  6  pwd
  7  whoami
  8  fortune
  9  cowsay Hello Ubuntu!
 10  history`,

  ps: () => `  PID TTY          TIME CMD
 1234 pts/0    00:00:01 bash
 5678 pts/0    00:00:00 portfolio-app
 9012 pts/0    00:00:00 ps`,

  uptime: () => {
    const uptime = Math.floor(Math.random() * 100) + 1;
    return ` ${new Date().toTimeString().split(' ')[0]} up ${uptime} min,  1 user,  load average: 0.${Math.floor(Math.random() * 50)}, 0.${Math.floor(Math.random() * 30)}, 0.${Math.floor(Math.random() * 20)}`;
  }
};
