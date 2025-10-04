import React from 'react'
import '../Pages_css/Education.css'

function Education() {
    return (
        <div className="Education">
            <h1>EDUCATION</h1>
            <div className="edu_details">
                <div className="degree">
                    <div className="degree_logo">
                        <img src="/degree_Logo.jpeg" alt="university_logo" />
                    </div>
                    <div className="degree_details">
                        <h2>Bachelor of Engineering (B.E.) </h2>

                        <p>KLE Technological University, Hubli</p>
                        <p>Department : Computer Science and Engineering</p>
                        <p>Year of Graduation : 2025  |  CGPA: 7.69</p>



                    </div>
                </div>
                <div className="university">
                    <div className="university_logo">
                        <img src="/puc.png" alt="school_logo" />
                    </div>
                    <div className="university_details">
                        <h2>Pre-University Education</h2>
                        <p>Bellary Independent PU College, Bellary</p>
                        <p>Stream: Physics, Chemistry, Mathematics, Biology</p>
                        <p>Year of Passing : 2020 | Percentage : 82%</p>
                        {/* <p>Percentage : 82%</p> */}

                    </div>
                </div>
                <div className="school">
                    <div className="school_logo">
                        <img src="/school_logo.png" alt="highschool_logo" />
                    </div>
                    <div className="school_details">
                        <h2>High School</h2>
                        <p>Vasavadatta Vidya Vihar, Sedam, Kalaburgi</p>
                        <p>Year of Passing : 2018</p>
                        <p>Percentage : 75%</p>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Education