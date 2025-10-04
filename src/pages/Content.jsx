import React from 'react'
import About from './About.jsx'
import '../Pages_css/Content.css'
import img from '/IMG_20250728_2239142.jpg'

const Content = () => {
    return (
        <>
            <div className="out">
                <div className="profile">
                    <div className="img">
                        <img src={img} alt="" />
                    </div>
                    <div className="details">
                        <h1>Harshal Kumar</h1>
                       <div className="contact">
                            <p>Email : harshalkumar@gmail.com</p>
                            <p>Phone : +91-7411603093 </p>
                       </div>
                        <p>Passionate Developer | Problem Solver | Tech Enthusiast</p>
                         <div className="btn">
                             <button id="btn1">View my work</button>
                             <button id="btn2">Get in touch</button>
                         </div>
                    </div>
                </div>
                <div className="in_out">
                    <div className="in">
                    <About/>
                </div>
                </div>
                
            
            </div>
        
                
        



        </>
    )
}

export default Content