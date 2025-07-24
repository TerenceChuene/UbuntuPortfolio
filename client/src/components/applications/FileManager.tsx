import { useState } from "react";
import { Home, Briefcase, FileText, Image, Folder, File, ArrowLeft } from "lucide-react";
import { fileSystem, FileSystemItem } from "@/data/fileSystem";

export default function FileManager() {
  const [currentPath, setCurrentPath] = useState('/');
  const [currentItems, setCurrentItems] = useState<FileSystemItem[]>(fileSystem['/'] || []);

  const navigateToFolder = (path: string) => {
    const items = fileSystem[path] || [];
    setCurrentPath(path);
    setCurrentItems(items);
  };

  const handleItemClick = (item: FileSystemItem) => {
    if (item.type === 'folder') {
      navigateToFolder(item.path);
    } else {
      // Handle file click - could open in modal or show content
      if (item.name === 'about.txt') {
        alert(`About Me

Name: John Developer
Role: Full Stack Developer & Ubuntu Enthusiast
Experience: 5+ years

Skills:
- Frontend: React, Vue.js, HTML5, CSS3, JavaScript
- Backend: Node.js, Python, Express, Django
- Database: PostgreSQL, MongoDB, Redis
- DevOps: Docker, Kubernetes, CI/CD, AWS
- OS: Ubuntu Linux (daily driver for 8+ years)

Passionate about open source technologies and creating user-friendly interfaces.`);
      } else if (item.name === 'resume.pdf') {
        alert('Resume would be displayed here!\n\nThis would typically open a PDF viewer or download the file.');
      } else if (item.name === 'contact.form') {
        alert('Contact Form\n\nEmail: john@example.com\nLinkedIn: linkedin.com/in/johndeveloper\nGitHub: github.com/johndeveloper');
      }
    }
  };

  const goBack = () => {
    if (currentPath === '/') return;
    
    const pathParts = currentPath.split('/').filter(p => p);
    pathParts.pop();
    const parentPath = pathParts.length > 0 ? '/' + pathParts.join('/') : '/';
    navigateToFolder(parentPath);
  };

  const getIcon = (item: FileSystemItem) => {
    if (item.type === 'folder') {
      return <Folder className="text-blue-500" size={32} />;
    }
    
    switch (item.name.split('.').pop()) {
      case 'txt':
        return <FileText className="text-gray-600" size={32} />;
      case 'pdf':
        return <File className="text-red-500" size={32} />;
      case 'js':
      case 'ts':
      case 'jsx':
      case 'tsx':
        return <File className="text-yellow-500" size={32} />;
      case 'form':
        return <File className="text-green-500" size={32} />;
      default:
        return <File className="text-gray-500" size={32} />;
    }
  };

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-48 bg-gray-50 border-r p-4">
        <div className="text-sm font-semibold mb-3 text-gray-700">Places</div>
        <div className="space-y-1">
          <button
            onClick={() => navigateToFolder('/')}
            className={`w-full p-2 rounded hover:bg-gray-200 cursor-pointer flex items-center space-x-2 text-left ${
              currentPath === '/' ? 'bg-gray-200' : ''
            }`}
          >
            <Home size={16} />
            <span>Home</span>
          </button>
          <button
            onClick={() => navigateToFolder('/projects')}
            className={`w-full p-2 rounded hover:bg-gray-200 cursor-pointer flex items-center space-x-2 text-left ${
              currentPath === '/projects' ? 'bg-gray-200' : ''
            }`}
          >
            <Briefcase size={16} />
            <span>Projects</span>
          </button>
          <button
            onClick={() => navigateToFolder('/resume')}
            className={`w-full p-2 rounded hover:bg-gray-200 cursor-pointer flex items-center space-x-2 text-left ${
              currentPath === '/resume' ? 'bg-gray-200' : ''
            }`}
          >
            <FileText size={16} />
            <span>Resume</span>
          </button>
          <button
            onClick={() => navigateToFolder('/media')}
            className={`w-full p-2 rounded hover:bg-gray-200 cursor-pointer flex items-center space-x-2 text-left ${
              currentPath === '/media' ? 'bg-gray-200' : ''
            }`}
          >
            <Image size={16} />
            <span>Media</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4">
        <div className="mb-4">
          <div className="flex items-center mb-2">
            {currentPath !== '/' && (
              <button
                onClick={goBack}
                className="text-blue-600 hover:underline text-sm mr-2 flex items-center space-x-1"
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>
            )}
            <div className="text-lg font-semibold">
              {currentPath === '/' ? 'Portfolio Files' : currentPath.split('/').pop()}
            </div>
          </div>
          <div className="text-sm text-gray-600">
            {currentPath === '/' ? 'Click on folders to explore' : `Path: ${currentPath}`}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {currentItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleItemClick(item)}
              className="p-4 rounded-lg hover:bg-gray-100 cursor-pointer flex flex-col items-center space-y-2 transition-colors"
            >
              {getIcon(item)}
              <span className="text-sm text-center">{item.name}</span>
            </button>
          ))}
        </div>

        {currentItems.length === 0 && (
          <div className="flex items-center justify-center h-64 text-gray-500">
            <div className="text-center">
              <Folder size={48} className="mx-auto mb-2 opacity-50" />
              <div>This folder is empty</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
