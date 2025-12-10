import React from "react";
import { MyportfolioStyle } from "./Myportfolio-style";
const MyportfolioComponent = () => {
    return (
        <MyportfolioStyle>
            <div className="tit">
                <h1 className="title">Portfolio</h1>
            </div>
            <div className="personaldetails">
                <div className="head">
                    <div className="text">
                        <h1 className="name">
                            <span className="r">Mohit Kumar KS</span>
                        </h1>
                        <p className="role">Full Stack Developer</p>
                        <p className="details">
                            Passionate software developer with expertise in modern web technologies.<br/>
                            Specialized in React, Node.js, and database management.<br/>
                            Committed to delivering high-quality, scalable solutions.
                        </p>
                        <div className="skills">
                            <h3>Core Skills</h3>
                            <ul>
                                <li>Frontend: React, JavaScript, HTML5, CSS3</li>
                                <li>Backend: Node.js, Express.js, MongoDB</li>
                                <li>Tools: Git, VS Code, Postman</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </MyportfolioStyle>
    )
};
export default MyportfolioComponent;