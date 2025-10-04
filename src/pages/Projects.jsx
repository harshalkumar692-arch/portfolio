import React from 'react'
import '../Pages_css/Projects.css'



function Projects() {
  return (
    <>
      <div className='Projects'>
        <h2>Projects</h2>

        <div className="blocks">
          <div className='bar' >
            <div className="title">
              <h3>Vizz - A Social Media App for Researchers</h3>
              <span><strong>April 2025 – May 2025</strong></span>
            </div>
            <div className="title_details">
              <p>
                Developed a MERN-based social-academic platform designed for research collaboration,
                featuring user profiles, post sharing, friend tagging, and short video reels.
                Integrated a job search functionality tailored for research and technology roles,
                with a clean, responsive frontend built using React.js and a robust backend
                using Node.js and MongoDB.
              </p>
            </div>
          </div>

          <div className='bar' >
            <div className="title">
              <h3>Enertransition - Preprint Server for Researchers  </h3>
              <span><strong>Feb 2025 – March 2025</strong></span>
            </div>

            <div className="title_details">
              <p>
                Built a secure MERN stack platform that enables authenticated users to submit research papers,
                with features such as extraction of external DOI links, generation of internal DOIs,
                and keyword-based search functionality for easy viewing and downloading.
                The frontend was deployed on cPanel and the backend on Render for scalable access,
                utilizing MongoDB and React.js to ensure responsive and efficient data handling.
              </p>
            </div>
          </div>

          <div className='bar' >
            <div className="title">
              <h3>Optimizing QoS in UAV Networks with SDN for Seamless Data Transfer</h3>
              <span><strong>March 2024 – June 2024</strong></span>
            </div>
            <div className="title_details">
              <p>
                Developed a simulation environment for UAV communication using Mininet-WiFi,
                integrated with an SDN controller for centralized network control.
                Implemented a dynamic path optimization algorithm to enhance QoS metrics
                such as packet flow, latency, and packet loss.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Projects;
