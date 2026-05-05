import React from 'react' 
import Navbar from "./components/Navbar"
import About from "./components/About"
import Education from "./components/Education"
import Skills from "./components/Skills"
import Contact  from './components/Contact'
import Projects from './components/Projects'

import './index.css';
function App() {
  return (
    <div className='w-full min-h-screen'>
      <Navbar />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
    </div>
  )
}

export default App


