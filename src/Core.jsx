import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar.jsx'
import Content from './pages/Content.jsx'
import Education from './pages/Education.jsx'
import Skills from './pages/Skills.jsx'
import Projects from './pages/Projects.jsx'

import Feedback from './pages/Feedback.jsx'
import Contact from './pages/Contact.jsx'

const Core = () => {
  return (
    <>
   <div className="core">
     <Navbar/>
     <div id="home"><Content /></div>
      <div id="education"><Education /></div>
      <div id="skills"><Skills /></div>
      <div id="projects"><Projects /></div>
      <div id="feedback"><Feedback /></div>
      <div id="contact"><Contact /></div>
   </div>
    </>
  )
}

export default Core