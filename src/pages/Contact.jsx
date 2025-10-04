import React from 'react'
import '../Pages_css/Contact.css'

function Contact() {
    return (
        <div className='Contact_icons'>
            <h1>Contact Me</h1>

            <div className="social">
                <div className="icons">
                    <a href="https://www.linkedin.com/in/harshal-kumar-96a694233" target='_blank'>
                    <img src="/linkedin.svg" alt="" />
                    <span>LinkedIn</span>
                </a>
                </div>
               <div className="icons">
                 <a href="https://github.com/harshalkumar692-arch" target='_blank'>
                    <img src="/github.svg" alt="" />
                    <span>GitHub</span>
                </a>
               </div>
                <div className="icons">
                    <a
                    href="mailto:harshalkumar692@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img src="/envelope.svg" alt="Email" />
                    <span>Email</span>
                </a>
                </div>
                <div className="icons">
                    <a href="https://www.instagram.com/_harshal_kumar_?igsh=MTJkMW9rdTBtcmlnYw==" target='_blank'>
                    <img src="/instagram.svg" alt="" />
                    <span>Instagram</span>
                </a>
                </div>

            </div>

        </div>
    )
}

export default Contact


