import React from 'react'
import ProjectCard from './ProjectCard'

const Projects = () => {
  const projectsData = [
    {
      name: 'ShareBite',
      description: 'A fully functional web application to reduce food wastage. Donors can share food images and location with NGOs and needy people. Features real-time location sharing, food condition monitoring with hardware sensors for temperature and gas levels.',
      techStack: ['Node.js', 'Express.js', 'MongoDB', 'HTML','ESP32 Chip', 'IoT Sensors'],
      // liveLink: 'https://sharebite-app.com',
      githubLink: 'https://github.com/er-pankaj-79/sharebite',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'AuthFlow',
      description: 'A complete secure authentication system with login, registration, email verification, logout, and password reset functionality. Built with JWT tokens for secure session management and modular, reusable components.',
      techStack: ['Node.js', 'Next.js', 'MongoDB', 'JWT', 'Next-Auth','TypeScript','API'],
      // liveLink: 'https://authflow-demo.com',
      githubLink: 'https://github.com/er-pankaj-79/authflow',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      name: 'Learnance',
      description: 'An interactive e-learning platform where students can take one-on-one sessions with subject experts. Features responsive design, course management, and real-time session scheduling.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'WebSocket','REST-API'],
      // liveLink: 'https://learnance-platform.com',
      githubLink: 'https://github.com/er-pankaj-79/learnance',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Forever',
      description: 'A full-stack e-commerce website with comprehensive admin panel. Features product catalog, shopping cart, secure checkout, order management, user authentication, and admin dashboard for inventory and sales tracking. Implements all essential e-commerce functionalities.',
      techStack: ['React', 'Tailwind CSS', 'Express.js', 'Node.js', 'Mongoose', 'MongoDB'],
      // liveLink: 'https://forever-ecommerce.com',
      githubLink: 'https://github.com/er-pankaj-79/Forever',
      color: 'from-pink-500 to-rose-500'
    },
    {
      name: 'TaskFlow',
      description: 'A production-ready full-stack task management application for organizing and tracking tasks efficiently. Features task creation, updating, deletion, status tracking, deadline management, and a clean, intuitive user interface for seamless productivity.',
      techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Vercel','Render'],
      liveLink: 'https://task-flow-rouge-omega.vercel.app/',
      githubLink: 'https://github.com/er-pankaj-79/task-flow',
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  return (
    <section id="projects" className="w-full scroll-mt-16 bg-gradient-to-br from-black via-slate-900 to-black py-12 px-4 md:px-8">
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-white">
              Featured Projects
            </span>
          </h2>
          <p className="text-gray-400 text-base max-w-2xl mx-auto">
            Explore my latest projects built with modern technologies and best practices in web development
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-fit mx-auto">
          {projectsData.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects