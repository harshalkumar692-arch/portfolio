import React from 'react'
import './Navbar.css'
import Dropdown from './Dropdown.jsx'


const Navbar = () => {
  return (
    <>
      <div className="head">
        <div className="items">
          <a href="#home">
            <p ><b>Harshal Kumar</b></p>
          </a>
          <a href="#education">
            <span>Education </span>
          </a>
          
          <a href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer">
            <span>Resume</span>
          </a>
          <a href="#skills">
            <span>Skills</span>
          </a>
          <a href="#projects">
            <span>Projects</span>
          </a>





          <a href="contact">
            <span>Contact</span>
          </a>
         
        </div>
        <div className="dropdown">
                <Dropdown/>
        
        </div>
      </div>

    </>
  )
}

export default Navbar