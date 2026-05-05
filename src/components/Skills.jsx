import React from 'react'

const Skills = () => {
  const skillsData = [
    {
      category: 'Frontend',
      icon: '💻',
      skills: [
        { name: 'HTML', level: 70 },
        { name: 'CSS', level: 60 },
        { name: 'JavaScript', level: 70 },
        { name: 'React JS', level: 76 },
        { name: 'Next JS', level: 36 },
        { name: 'Tailwind CSS', level: 65 }
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Node JS', level: 78 },
        { name: 'Express JS', level: 80 },
        { name: 'JavaScript', level: 76 },
        { name: 'Java', level: 50 }
      ],
      color: 'from-green-500 to-emerald-500'
    },
    {
      category: 'Database',
      icon: '🗄️',
      skills: [
        { name: 'MongoDB', level: 80 },
        { name: 'MySQL', level: 85 }
      ],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      category: 'Other',
      icon: '🛠️',
      skills: [
        { name: 'Data Structure & Algorithm', level: 90 },
        { name: 'Git', level: 70 },
        { name: 'GitHub', level: 70 },
        { name: 'Postman', level: 60 },
        { name: 'VS Code', level: 95 }
      ],
      color: 'from-purple-500 to-pink-500'
    }
  ]

  return (
    <section id="skills" className="w-full scroll-mt-16 bg-gradient-to-br from-black via-slate-900 to-black py-12 px-4 md:px-8">
      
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
              Area of Expertise
            </span>
          </h2>
          <p className="text-gray-400 text-base max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels across different technologies and domains
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((skillCategory, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card background gradient */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
              
              {/* Card content */}
              <div className="relative bg-slate-800/50 backdrop-blur border border-purple-500/20 rounded-xl p-6 h-full hover:border-purple-500/50 transition-all duration-300 transform group-hover:scale-105">
                
                {/* Icon & Category */}
                <div className="mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${skillCategory.color} rounded-lg flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                    {skillCategory.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{skillCategory.category}</h3>
                  <div className={`h-1 w-12 bg-gradient-to-r ${skillCategory.color} rounded-full`}></div>
                </div>

                {/* Skills List */}
                <ul className="space-y-4">
                  {skillCategory.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="group/skill">
                      {/* Skill Name & Percentage */}
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-semibold text-gray-300 group-hover/skill:text-white transition-colors">
                          {skill.name}
                        </p>
                        <span className={`text-xs font-bold bg-gradient-to-r ${skillCategory.color} bg-clip-text text-transparent`}>
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress Bar Background */}
                      <div className="h-2.5 bg-slate-700 rounded-full overflow-hidden border border-slate-600">
                        {/* Animated Progress Bar */}
                        <div
                          className={`h-full bg-gradient-to-r ${skillCategory.color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </ul>

                {/* Card bottom accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${skillCategory.color} rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Footer */}
        <div className="mt-12 pt-8">
          <div className="ml-60  grid grid-cols-1 md:grid-cols-4 ml-10 gap-6 text-center">
            <div className="group cursor-pointer">
              <div className="text-4xl font-bold text-indigo-400 group-hover:text-purple-400 transition-colors">20+</div>
              <p className="text-gray-400 mt-2">Technologies</p>
            </div>
            <div className="group cursor-pointer">
              <div className="text-4xl font-bold text-indigo-400 group-hover:text-purple-400 transition-colors">5+</div>
              <p className="text-gray-400 mt-2">Projects</p>
            </div>
            <div className="group cursor-pointer">
              <div className="text-4xl font-bold text-indigo-400 group-hover:text-purple-400 transition-colors">100%</div>
              <p className="text-gray-400 mt-2">Dedicated</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Skills