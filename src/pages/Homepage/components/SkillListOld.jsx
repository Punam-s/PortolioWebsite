import React from "react";
import { Button } from 'react-bootstrap';
// import * as Icons from "react-icons/si"; // Simple Icons

export const SkillList = ({ mySkills }) => {
    if (!mySkills || mySkills.length === 0) return null;

    const skillsData = mySkills[0]; // you have one main section with categories
    const { heading, description, experience_headline, button_text, upload_resume, resume_url, skills = [] } = skillsData;

    //   const BASE_URL = "http://your-domain-or-localhost/public/"; // change to your API base path
    
    const animations = [
        "slide-right",
        "flip-right",
        "flip-left",
        "zoom-in",
        "slide-left",
    ];

    const getColoredIcon = (skillName) => {
        const key = skillName.toLowerCase().replace(/\s+/g, '');

        const deviconMap = {
            javascript: "javascript",
            react: "react",
            "react js": "react",
            node: "nodejs",
            "node js": "nodejs",
            php: "php",
            laravel: "laravel",
            html5: "html5",
            html: "html5",
            css: "css3",
            mysql: "mysql",
            mongodb: "mongodb",
            bootstrap: "bootstrap",
            tailwind: "tailwindcss",
            java: "java",
            python: "python",
            git: "git",
            github: "github",
            aws: "amazonwebservices",
            docker: "docker",
            vue: "vuejs",
            "vue js": "vuejs",
            angular: "angularjs",
            angularjs: "angularjs",
            angular2: "angularjs",
            angular2js: "angularjs",
            postgresql: "postgresql",
            scss: "scss",
            spring: "spring",
        };

        let value = deviconMap[key] + "/" + deviconMap[key] + "-original.svg";

        // auto attempt: remove spaces
        if (!deviconMap[key]) {
            let compact = key.replace(/\s+/g, '');
            value = compact + "/" + compact + "-original.svg";
        }

        if (value) {
            return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${value}`;
        }
        
        // fallback generic icon
        return "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/code/code-original.svg";
    };

    return (   
    <section>

        <div
            className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4"
            style={{ maxWidth: "800px" }}
        >
            <div className="hero-heading text-primary mb-2">
                {/* My <span>Skills</span> */}
                {heading || "My Skills"}
            </div>
            <div className="sub-title text-muted" dangerouslySetInnerHTML={{ __html: description }}></div>
        </div>

        {/* My Skills Section */}
        <div className="d-flex flex-wrap justify-content-center row-gap-3 column-gap-4 mb-5">
                    
            {skills.map((skill, index) => {

                // const IconComponent = getSkillIcon(skill.skill_name);
                const animation = animations[index % animations.length];

                return (
                <div key={skill.id} data-aos={animation} className="hexagon-shape">
                    <div className="icon text-center">
                        {/* <img
                            // src={`${BASE_URL}${skill.skill_logo}`}
                            src={require("../../../assets/images/html-icon.png")}
                            alt={skill.skill_name}
                            className="img-fluid"
                        /> */}
                        {/* <div className="icon img-fluid">
                            <IconComponent size={40} />
                        </div> */}

                        <img
                            src={getColoredIcon(skill.skill_name)}
                            alt={skill.skill_name}
                            className="img-fluid"
                            width={40}
                            height={40}
                        />
                    </div>
                    
                    <div className="skill-name fs-18 fw-medium text-warning mt-2">
                        {skill.skill_name}
                    </div>
                </div>
                );
            })}

            {/* <div data-aos="slide-right" className="hexagon-shape">
                <div className="icon text-center">
                    <img
                    src={require("../../../assets/images/html-icon.png")}
                    alt="HTML"
                    className="img-fluid"
                    />
                </div>
                <div className="skill-name fs-18 fw-medium text-warning mt-2">
                    HTML5
                </div>
            </div>
            <div data-aos="flip-right" className="hexagon-shape">
                <div className="icon text-center">
                    <img
                    src={require("../../../assets/images/css-icon.png")}
                    alt="CSS"
                    className="img-fluid"
                    />
                </div>
                <div className="skill-name fs-18 fw-medium text-warning mt-2">
                    CSS3
                </div>
            </div>
            <div data-aos="flip-left" className="hexagon-shape">
                <div className="icon text-center">
                    <img
                    src={require("../../../assets/images/javascript-icon.png")}
                    alt="Javascript"
                    className="img-fluid"
                    />
                </div>
                <div className="skill-name fs-18 fw-medium text-warning mt-2">
                    Javascript
                </div>
            </div>
            <div data-aos="zoom-in" className="hexagon-shape">
                <div className="icon text-center">
                    <img
                    src={require("../../../assets/images/jquery-icon.png")}
                    alt="Jquery"
                    className="img-fluid"
                    />
                </div>
                <div className="skill-name fs-18 fw-medium text-warning mt-2">
                    JQuery
                </div>
            </div>
            <div data-aos="flip-left" className="hexagon-shape">
                <div className="icon text-center">
                    <img
                    src={require("../../../assets/images/react-icon.png")}
                    alt="React"
                    className="img-fluid"
                    />
                </div>
                <div className="skill-name fs-18 fw-medium text-warning mt-2">
                    React
                </div>
            </div>
            <div data-aos="flip-right" className="hexagon-shape">
                <div className="icon text-center">
                    <img
                    src={require("../../../assets/images/bootstrap-icon.png")}
                    alt="Bootstrap"
                    className="img-fluid"
                    />
                </div>
                <div className="skill-name fs-18 fw-medium text-warning mt-2">
                    Bootstrap
                </div>
            </div>
            <div data-aos="slide-left" className="hexagon-shape">
                <div className="icon text-center">
                    <img
                    src={require("../../../assets/images/figma-icon.png")}
                    alt="Figma"
                    className="img-fluid"
                    />
                </div>
                <div className="skill-name fs-18 fw-medium text-warning mt-2">
                    Figma
                </div>
            </div> */}

        </div>

        <div className="btn-wrapper text-center">
            <div className="fs-5 fw-bold text-theme3 mb-4">
                {experience_headline}
            </div>
            { upload_resume ? (
                <Button
                    href={resume_url}
                    download
                    variant="primary"
                    className="btn-custom d-inline-flex align-items-center justify-content-center gap-2"
                >
                    <i className="bi bi-download"></i> { button_text ?? 'Download My Resume'}
                </Button>
            ) : null}

        </div>
    </section>

  );
};