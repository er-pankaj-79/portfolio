import React from 'react'

const EducationCard = (props) => {
    const educationData = props.prop ;
  return (
    <>
          {educationData.map((edu, index) => (
            <div key={index} className='group relative h-50%vh'>
              {/* Card background gradient */}
              <div className='absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl opacity-0 group-hover:opacity-100 blur transition duration-500'></div>
              
              {/* Card content */}
              <div className='relative bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur border border-purple-500/20 rounded-3xl h-full overflow-hidden hover:border-purple-500/50 transition-all duration-300 flex flex-col'>
                
                {/* Logo Section - Full Width Top */}
                <div className='relative h-50 flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-700/50 to-slate-800/50'>
                  <div className='relative'>
                    {/* Glow background */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${edu.color} rounded-2xl blur-3xl opacity-40`}></div>
                    
                    {/* Logo container */}
                    <div className={`relative bg-gradient-to-br ${edu.color} p-2 rounded-2xl`}>
                      <img
                        src={edu.logo}
                        alt={edu.institution}
                        className='w-40 h-40 object-cover rounded-2xl'
                      />
                    </div>
                  </div>
                </div>

                {/* Content Section - Scrollable Area */}
                <div className='text-white p-6 flex flex-col flex-grow justify-between'>
                  
                  {/* Institution & Degree */}
                  <div className='space-y-4'>
                    {/* Degree Badge */}
                    <div className='inline-block'>
                      <span className='bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-400/50 text-indigo-300 px-3 py-1 rounded-full text-sm font-semibold'>
                        {edu.degree}
                      </span>
                    </div>

                    {/* Institution Name */}
                    <div>
                      <h3 className='text-xl font-bold leading-tight'>
                        {edu.institution}
                      </h3>
                      <div className='h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-2'></div>
                    </div>

                    {/* Location */}
                    <div className='flex items-center gap-2'>
                      <span className='text-purple-400'>📍</span>
                      <p className='text-sm text-gray-300'>{edu.location}</p>
                    </div>

                    {/* Field of Study */}
                    {edu.field && (
                      <div>
                        <p className='text-xs text-gray-400 font-semibold mb-1'>SPECIALIZATION</p>
                        <p className='text-sm font-semibold text-indigo-300'>{edu.field}</p>
                      </div>
                    )}
                  </div>

                  {/* Footer Stats */}
                  <div className='mt-6 pt-6 border-t border-purple-500/30 space-y-3'>
                    <div className='grid grid-cols-2 gap-3'>
                      <div className='bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-lg p-3 text-center'>
                        <p className='text-xs text-gray-400 uppercase tracking-wider mb-1'>CGPA</p>
                        <p className='text-lg font-bold text-indigo-400'>{edu.cgpa}</p>
                      </div>
                      <div className='bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-lg p-3 text-center'>
                        <p className='text-xs text-gray-400 uppercase tracking-wider mb-1'>Status</p>
                        <p className='text-lg font-bold text-purple-400'>{edu.duration}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className='absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
              </div>
            </div>
          ))}
    </>
  )
}

export default EducationCard