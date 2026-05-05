import React from 'react'
import ymcaLogo from "../assets/ymca_university_of_science_technology_faridabad_logo.jpg"
import hbseLogo from "../assets/HBSEimages.jpg"
import EducationCard from './EducationCard'

const Education = () => {
  const GraduationData = [
    {
      institution: 'YMCA University of Science & Technology',
      degree: 'B.Tech',
      field: 'Electronics and Computer Engineering',
      cgpa: '7.43',
      duration: 'Pursuing',
      location: 'Faridabad, Haryana',
      logo: ymcaLogo,
      color: 'from-blue-500 to-cyan-500'
    }
  ]
    const SenSecData = [
    {
      institution: 'Haryana Board Of School Education',
      degree: '12th',
      field: 'PCM - Non Medical',
      cgpa: '90.4%',
      duration: 'Passed',
      location: 'Ellenabad, Sirsa',
      logo: hbseLogo,
      color: 'from-blue-500 to-cyan-500'
    }
  ]
    const SecData = [
    {
      institution: 'Haryana Board Of School Education',
      degree: '10th',
      field: '',
      cgpa: '84.4%',
      duration: 'Passed',
      location: 'Ellenabad, Sirsa',
      logo: hbseLogo,
      color: 'from-blue-500 to-cyan-500'
    }
  ]

  return (
    <section id="education" className='w-full scroll-mt-10 min-h-screen bg-gradient-to-br from-black via-slate-900 to-black pt-10 pb-20 px-4 md:px-8'>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-40 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-2000"></div>
      </div>

      {/* Content */}
      <div className='relative z-10 max-w-6xl mx-auto'>
        
        {/* Section Header */}
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4'>
            <span className='text-white'>
              Crafting My Education Story
            </span>
          </h2>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            Building strong foundations through quality education and continuous learning
          </p>
        </div>

        {/* Education Cards Container */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <EducationCard prop={GraduationData}></EducationCard>
          <EducationCard prop={SenSecData}></EducationCard>
          <EducationCard prop={SecData}></EducationCard>
        </div>
      </div>

    </section>
  )
}

export default Education