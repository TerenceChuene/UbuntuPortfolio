import { User, Mail, Github, Linkedin, MapPin, Calendar } from "lucide-react";

const skills = [
  'React', 'Vue.js', 'TypeScript', 'Node.js', 'Python', 'Django',
  'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS', 'Linux'
];

const experience = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Tech Solutions Inc.',
    period: '2020 - Present',
    description: 'Led development of scalable web applications using React, Node.js, and cloud technologies.'
  },
  {
    title: 'Full Stack Developer',
    company: 'Digital Innovation Co.',
    period: '2018 - 2020',
    description: 'Developed and maintained multiple client projects using modern web technologies.'
  },
  {
    title: 'Junior Developer',
    company: 'StartUp Ventures',
    period: '2016 - 2018',
    description: 'Started career building responsive websites and learning full-stack development.'
  }
];

export default function AboutMe() {
  return (
    <div className="p-6 h-full overflow-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
          <User size={48} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">John Developer</h1>
        <p className="text-lg text-gray-600 mb-4">Full Stack Developer & Ubuntu Enthusiast</p>
        
        <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <MapPin size={16} />
            <span>San Francisco, CA</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar size={16} />
            <span>5+ years experience</span>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a 
            href="mailto:john@example.com" 
            className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <Mail size={20} className="text-blue-500" />
            <div>
              <div className="font-medium">Email</div>
              <div className="text-sm text-gray-600">john@example.com</div>
            </div>
          </a>
          
          <a 
            href="https://github.com/johndeveloper" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <Github size={20} className="text-gray-700" />
            <div>
              <div className="font-medium">GitHub</div>
              <div className="text-sm text-gray-600">johndeveloper</div>
            </div>
          </a>
          
          <a 
            href="https://linkedin.com/in/johndeveloper" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <Linkedin size={20} className="text-blue-600" />
            <div>
              <div className="font-medium">LinkedIn</div>
              <div className="text-sm text-gray-600">johndeveloper</div>
            </div>
          </a>
        </div>
      </div>

      {/* Skills */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-orange-500 text-white rounded-full text-sm font-medium hover:bg-orange-600 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Experience</h2>
        <div className="space-y-6">
          {experience.map((job, index) => (
            <div key={index} className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-semibold text-lg text-gray-800">{job.title}</h3>
              <div className="text-orange-600 font-medium">{job.company}</div>
              <div className="text-sm text-gray-500 mb-2">{job.period}</div>
              <p className="text-gray-600 text-sm leading-relaxed">{job.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">About</h2>
        <p className="text-gray-600 leading-relaxed">
          Passionate full-stack developer with over 5 years of experience building scalable web applications. 
          I love working with modern technologies like React, Node.js, and Python, and I'm a daily Ubuntu user 
          who believes in the power of open-source software. When I'm not coding, you can find me contributing 
          to open-source projects, learning new technologies, or helping others in the developer community.
        </p>
      </div>
    </div>
  );
}
