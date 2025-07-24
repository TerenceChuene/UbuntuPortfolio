import { useState } from "react";
import { Home, Briefcase, FileText, Image, Folder, File, ArrowLeft } from "lucide-react";
import { fileSystem, FileSystemItem } from "@/data/fileSystem";
import { useIsMobile } from "@/hooks/use-mobile";

export default function FileManager() {
  const [currentPath, setCurrentPath] = useState('/');
  const [currentItems, setCurrentItems] = useState<FileSystemItem[]>(fileSystem['/'] || []);
  const isMobile = useIsMobile();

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
    const iconSize = isMobile ? 24 : 32;
    
    if (item.type === 'folder') {
      return <Folder className="text-blue-500" size={iconSize} />;
    }
    
    switch (item.name.split('.').pop()) {
      case 'txt':
        return <FileText className="text-gray-600" size={iconSize} />;
      case 'pdf':
        return <File className="text-red-500" size={iconSize} />;
      case 'js':
      case 'ts':
      case 'jsx':
      case 'tsx':
        return <File className="text-yellow-500" size={iconSize} />;
      case 'form':
        return <File className="text-green-500" size={iconSize} />;
      default:
        return <File className="text-gray-500" size={iconSize} />;
    }
  };

  return (
    <div className={`flex h-full bg-white ${isMobile ? 'flex-col' : ''}`}>
      {/* Sidebar */}
      <div className={`${isMobile ? 'w-full h-20 flex flex-row overflow-x-auto' : 'w-48'} bg-gray-50 border-r ${isMobile ? 'p-2' : 'p-4'}`}>
        {!isMobile && <div className="text-sm font-semibold mb-3 text-gray-700">Places</div>}
        <div className={`${isMobile ? 'flex space-x-2' : 'space-y-1'}`}>
          <button
            onClick={() => navigateToFolder('/')}
            className={`${isMobile ? 'flex-shrink-0 px-3 py-1.5' : 'w-full p-2'} rounded hover:bg-gray-200 cursor-pointer flex items-center space-x-2 text-left ${
              currentPath === '/' ? 'bg-gray-200' : ''
            }`}
          >
            <Home size={isMobile ? 14 : 16} />
            <span className={isMobile ? 'text-xs' : ''}>Home</span>
          </button>
          <button
            onClick={() => navigateToFolder('/projects')}
            className={`${isMobile ? 'flex-shrink-0 px-3 py-1.5' : 'w-full p-2'} rounded hover:bg-gray-200 cursor-pointer flex items-center space-x-2 text-left ${
              currentPath === '/projects' ? 'bg-gray-200' : ''
            }`}
          >
            <Briefcase size={isMobile ? 14 : 16} />
            <span className={isMobile ? 'text-xs' : ''}>Projects</span>
          </button>
          <button
            onClick={() => navigateToFolder('/resume')}
            className={`${isMobile ? 'flex-shrink-0 px-3 py-1.5' : 'w-full p-2'} rounded hover:bg-gray-200 cursor-pointer flex items-center space-x-2 text-left ${
              currentPath === '/resume' ? 'bg-gray-200' : ''
            }`}
          >
            <FileText size={isMobile ? 14 : 16} />
            <span className={isMobile ? 'text-xs' : ''}>Resume</span>
          </button>
          <button
            onClick={() => navigateToFolder('/media')}
            className={`${isMobile ? 'flex-shrink-0 px-3 py-1.5' : 'w-full p-2'} rounded hover:bg-gray-200 cursor-pointer flex items-center space-x-2 text-left ${
              currentPath === '/media' ? 'bg-gray-200' : ''
            }`}
          >
            <Image size={isMobile ? 14 : 16} />
            <span className={isMobile ? 'text-xs' : ''}>Media</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 ${isMobile ? 'p-2 overflow-y-auto' : 'p-4'}`}>
        <div className={`${isMobile ? 'mb-2' : 'mb-4'}`}>
          <div className={`flex items-center ${isMobile ? 'mb-1' : 'mb-2'}`}>
            {currentPath !== '/' && (
              <button
                onClick={goBack}
                className={`text-blue-600 hover:underline ${isMobile ? 'text-xs mr-1' : 'text-sm mr-2'} flex items-center space-x-1`}
              >
                <ArrowLeft size={isMobile ? 12 : 16} />
                <span>Back</span>
              </button>
            )}
            <div className={`${isMobile ? 'text-base' : 'text-lg'} font-semibold`}>
              {currentPath === '/' ? 'Portfolio Files' : currentPath.split('/').pop()}
            </div>
          </div>
          <div className={`${isMobile ? 'text-xs' : 'text-sm'} text-gray-600`}>
            {currentPath === '/' ? 'Click on folders to explore' : `Path: ${currentPath}`}
          </div>
        </div>

        <div className={`grid ${isMobile ? 'grid-cols-3 gap-2' : 'grid-cols-4 gap-4'}`}>
          {currentItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleItemClick(item)}
              className={`${isMobile ? 'p-2' : 'p-4'} rounded-lg hover:bg-gray-100 active:bg-gray-200 cursor-pointer flex flex-col items-center space-y-2 transition-colors`}
            >
              <div className={isMobile ? '[&>svg]:!w-6 [&>svg]:!h-6' : ''}>
                {getIcon(item)}
              </div>
              <span className={`${isMobile ? 'text-xs' : 'text-sm'} text-center leading-tight`}>{item.name}</span>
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
