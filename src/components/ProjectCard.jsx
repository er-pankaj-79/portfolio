import React from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const ProjectCard = ({ project }) => {
  const { name, description, techStack, liveLink, githubLink, color } = project

  return (
    <div className="group relative">
      {/* Card background gradient */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${color || 'from-indigo-500 to-purple-500'} rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500`}></div>
      
      {/* Card content */}
      <div className="relative bg-slate-800/50 backdrop-blur border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 transform group-hover:scale-105 h-full">
        
        {/* Card content */}
        <div className="p-6">
          
          {/* Project Name */}
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
            {name}
          </h3>

          {/* Project Description */}
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {description}
          </p>

          {/* Tech Stack */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-2">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {techStack && techStack.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-400/30 rounded-full text-xs font-semibold text-indigo-300 hover:border-indigo-400/60 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-4 border-t border-purple-500/20">
            {/* Live Link */}
            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <FaExternalLinkAlt size={16} />
                Live
              </a>
            )}
            
            {/* GitHub Link */}
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-gray-400 text-gray-300 font-semibold rounded-lg hover:bg-gray-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105"
              >
                <FaGithub size={16} />
                Code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard