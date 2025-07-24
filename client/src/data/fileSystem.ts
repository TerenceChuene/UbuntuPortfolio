export interface FileSystemItem {
  name: string;
  type: 'file' | 'folder';
  path: string;
  size?: string;
  modified?: string;
  content?: string;
}

export const fileSystem: Record<string, FileSystemItem[]> = {
  '/': [
    { name: 'about.txt', type: 'file', path: '/about.txt', size: '1.2 KB', modified: '2024-01-15' },
    { name: 'resume.pdf', type: 'file', path: '/resume.pdf', size: '245 KB', modified: '2024-01-10' },
    { name: 'projects', type: 'folder', path: '/projects', modified: '2024-01-20' },
    { name: 'contact.form', type: 'file', path: '/contact.form', size: '0.5 KB', modified: '2024-01-18' },
    { name: 'media', type: 'folder', path: '/media', modified: '2024-01-12' },
    { name: 'resume', type: 'folder', path: '/resume', modified: '2024-01-10' },
  ],
  '/projects': [
    { name: 'portfolio-site', type: 'folder', path: '/projects/portfolio-site', modified: '2024-01-20' },
    { name: 'react-todo-app', type: 'folder', path: '/projects/react-todo-app', modified: '2024-01-18' },
    { name: 'weather-dashboard', type: 'folder', path: '/projects/weather-dashboard', modified: '2024-01-15' },
    { name: 'e-commerce-api', type: 'folder', path: '/projects/e-commerce-api', modified: '2024-01-12' },
    { name: 'mobile-expense-tracker', type: 'folder', path: '/projects/mobile-expense-tracker', modified: '2024-01-08' },
    { name: 'blog-engine', type: 'folder', path: '/projects/blog-engine', modified: '2024-01-05' },
  ],
  '/projects/portfolio-site': [
    { name: 'README.md', type: 'file', path: '/projects/portfolio-site/README.md', size: '2.1 KB' },
    { name: 'package.json', type: 'file', path: '/projects/portfolio-site/package.json', size: '1.8 KB' },
    { name: 'src', type: 'folder', path: '/projects/portfolio-site/src' },
    { name: 'public', type: 'folder', path: '/projects/portfolio-site/public' },
  ],
  '/projects/react-todo-app': [
    { name: 'README.md', type: 'file', path: '/projects/react-todo-app/README.md', size: '1.5 KB' },
    { name: 'package.json', type: 'file', path: '/projects/react-todo-app/package.json', size: '1.2 KB' },
    { name: 'app.js', type: 'file', path: '/projects/react-todo-app/app.js', size: '3.4 KB' },
    { name: 'components', type: 'folder', path: '/projects/react-todo-app/components' },
  ],
  '/media': [
    { name: 'screenshots', type: 'folder', path: '/media/screenshots', modified: '2024-01-12' },
    { name: 'profile-pictures', type: 'folder', path: '/media/profile-pictures', modified: '2024-01-10' },
    { name: 'project-demos', type: 'folder', path: '/media/project-demos', modified: '2024-01-08' },
  ],
  '/resume': [
    { name: 'john_developer_resume.pdf', type: 'file', path: '/resume/john_developer_resume.pdf', size: '245 KB' },
    { name: 'cover_letter.pdf', type: 'file', path: '/resume/cover_letter.pdf', size: '89 KB' },
    { name: 'portfolio_summary.md', type: 'file', path: '/resume/portfolio_summary.md', size: '1.8 KB' },
  ],
};
