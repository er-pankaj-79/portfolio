import React from "react"
import profile from "../assets/ProfessionalPankaj.png"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { SiLeetcode } from "react-icons/si"
import { BiSolidDownload } from "react-icons/bi"

const About = () => {
  return (
    <section id="home" className="w-full scroll-mt-16 min-h-screen bg-gradient-to-br from-black via-slate-900 to-black flex items-center justify-center overflow-hidden">
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-24">
        
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left: Image with decorative elements */}
          <div className="flex justify-center items-center order-2 md:order-1">
            <div className="relative">
              {/* Glow background */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-50"></div>
              
              {/* Image container */}
              <div className="relative bg-gradient-to-br from-indigo-400 to-purple-600 p-1 rounded-3xl">
                <img
                  src={profile}
                  alt="Pankaj Swami"
                  className="w-full max-w-[320px] h-[420px] object-cover rounded-3xl"
                />
              </div>

              {/* Badge */}
              <div className="absolute -bottom-4 -right-4 bg-indigo-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                Full Stack Dev
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="text-white text-center md:text-left order-1 md:order-2">

            {/* Subtitle */}
            <p className="text-sm md:text-base font-semibold text-indigo-400 uppercase tracking-widest mb-3">
              👋 Welcome to my portfolio
            </p>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Hi, I'm <span className="text-white">Pankaj Swami</span>
            </h1>

            {/* Tagline */}
            <h3 className="text-xl md:text-2xl text-gray-300 font-semibold mb-6">
              Full Stack Developer & Problem Solver
            </h3>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-400 leading-relaxed mb-8 max-w-xl">
              I'm a <span className="text-indigo-400 font-semibold">final year B.Tech graduate</span> in Electronics and Computer Engineering, specializing as a <span className="text-indigo-400 font-semibold">Full Stack Developer</span>. Passionate about crafting <span className="text-purple-400 font-semibold">elegant solutions</span> to complex problems using <span className="text-purple-400 font-semibold">Data Structures & Algorithms</span>. I build responsive web applications with <span className="text-purple-400 font-semibold">React</span>, <span className="text-purple-400 font-semibold">Node.js</span>, <span className="text-purple-400 font-semibold">MongoDB</span>, and modern technologies. Driven by curiosity and continuous learning.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="PankajResume1.pdf" download>
                <button className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                  <BiSolidDownload className="text-xl" />
                  Download Resume
                </button>
              </a>
              <a href="#projects">
                <button className="w-full sm:w-auto px-8 py-3 border-2 border-indigo-400 text-indigo-400 font-semibold rounded-lg hover:bg-indigo-400 hover:text-white transition-all duration-300 transform hover:scale-105">
                  View My Work
                </button>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center md:justify-start gap-6 items-center">
              <p className="text-gray-400 text-sm font-semibold">Connect with me:</p>
              
              <div className="flex gap-4">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/pankajswami79/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-110"
                >
                  <FaLinkedin />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/er-pankaj-79"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-800 rounded-full flex items-center justify-center text-white text-xl hover:shadow-lg hover:shadow-slate-500/50 transition-all duration-300 transform hover:scale-110"
                >
                  <FaGithub />
                </a>
                
                {/* LeetCode */}
                <a
                  href="https://leetcode.com/u/Pankaj_79/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white text-xl hover:shadow-lg hover:shadow-yellow-500/50 transition-all duration-300 transform hover:scale-110"
                >
                  <SiLeetcode />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About