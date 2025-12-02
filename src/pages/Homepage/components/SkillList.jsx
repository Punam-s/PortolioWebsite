import React from "react";
import { Button } from "react-bootstrap";

export const SkillList = ({ mySkills }) => {
    if (!mySkills || mySkills.length === 0) return null;

    const skillsData = mySkills[0]; // only one group of skills based on your structure
    const { 
        heading, 
        description, 
        experience_headline, 
        button_text, 
        upload_resume, 
        resume_url,
        skills = []
    } = skillsData;

    const skillImageMap = {
        android: require("../../../assets/images/skills/Android.png"),
        angularjs: require("../../../assets/images/skills/AngularJS.png"),
        azure: require("../../../assets/images/skills/Azure.png"),
        aws: require("../../../assets/images/skills/AWS.png"),
        bootstrap: require("../../../assets/images/skills/bootstrap-icon.png"),
        
        css: require("../../../assets/images/skills/css-icon.png"),
        django: require("../../../assets/images/skills/Django.png"),
        docker: require("../../../assets/images/skills/Docker.png"),
        dotnet: require("../../../assets/images/skills/NET.png"),
        figma: require("../../../assets/images/skills/figma-icon.png"),
        flutter: require("../../../assets/images/skills/Flutter.png"),
        flask: require("../../../assets/images/skills/Flask.png"),
        git: require("../../../assets/images/skills/Git.png"),
        github: require("../../../assets/images/skills/GitHub.png"),
        graphql: require("../../../assets/images/skills/GraphQL.png"),

        html: require("../../../assets/images/skills/html-icon.png"),
        ionic: require("../../../assets/images/skills/Ionic.png"),
        javascript: require("../../../assets/images/skills/javascript-icon.png"),
        jquery: require("../../../assets/images/skills/jQuery.png"),
        jira: require("../../../assets/images/skills/Jira.png"),
        java: require("../../../assets/images/skills/Java.png"),

        kubernetes: require("../../../assets/images/skills/Kubernetes.png"),
        laravel: require("../../../assets/images/skills/Laravel.png"), 
        mongodb: require("../../../assets/images/skills/MongoDB.png"),
        mongoosejs: require("../../../assets/images/skills/Mongoose.js.png"),
        mysql: require("../../../assets/images/skills/MySQL.png"),
        nestjs: require("../../../assets/images/skills/Nest.js.png"),
        nodejs: require("../../../assets/images/skills/Node.js.png"),

        php: require("../../../assets/images/skills/PHP.png"),
        postman: require("../../../assets/images/skills/Postman.png"),
        python: require("../../../assets/images/skills/Python.png"),
        perl: require("../../../assets/images/skills/Perl.png"),
        postgressql: require("../../../assets/images/skills/PostgresSQL.png"),
        qwik: require("../../../assets/images/skills/Qwik.png"),

        reactjs: require("../../../assets/images/skills/react-icon.png"),
        redis: require("../../../assets/images/skills/Redis.png"),
        ruby: require("../../../assets/images/skills/Ruby.png"),
        sqlite: require("../../../assets/images/skills/SQLite.png"),
        swift: require("../../../assets/images/skills/Swift.png"),
        spring: require("../../../assets/images/skills/Spring.png"),
        tailwaindcss: require("../../../assets/images/skills/Tailwind CSS.png"),
        typescript: require("../../../assets/images/skills/TypeScript.png"),
        
        vitejs: require("../../../assets/images/skills/Vite.js.png"),
        vuejs: require("../../../assets/images/skills/Vue.js.png"),
    };

    const handleDownloadResume = (e) => {
        e.preventDefault();

        const url = resume_url;
        if (!url) {
            console.warn("Resume URL is missing");
            return;
        }

        const isSameOrigin = url.startsWith(window.location.origin);

        if (!isSameOrigin) {
            // For external links (Google Drive, another domain), open in new tab
            window.open(url, "_blank", "noopener,noreferrer");
            return;
        }

        // For same-origin files, force download
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", url.split("/").pop() || "resume.pdf");
        document.body.appendChild(link);
        link.click();
        link.remove();
    };


  return (
    <section id="skillsSection" className="my-skills-section bg-white py-5">
        <div className="container-xl my-md-3 position-relative">
            
            {/* Heading */}
            <div className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4" style={{ maxWidth: "800px" }}>
                <div className="hero-heading text-primary mb-2">
                    {heading ? heading : "My Skills"}
                </div>
                <div className="sub-title text-muted">
                    {description ?? ''}
                </div>
            </div>

            {/* Dynamically Rendering Skills */}
            <div className="d-flex flex-wrap justify-content-center row-gap-3 column-gap-4 mb-5">
                {skills.map((skill, index) => {
                    const imgKey = skill.skill_name?.toLowerCase().replace(/[^a-z]/g, ""); 

                    const imageSrc = skillImageMap[imgKey] ?? '';
                    console.log("Image Src: ", imgKey);

                    return (
                        <div key={index} className="hexagon-shape" data-aos="fade-up">
                            <div className="icon text-center">
                                <img src={imageSrc} alt={skill.skill_name || "Skill"} className="img-fluid" />
                            </div>
                            <div className="skill-name fs-18 fw-medium text-warning mt-2">
                                {skill.skill_name}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Resume Button */}
            <div className="btn-wrapper text-center">
                <div className="fs-5 fw-bold text-theme3 mb-4">
                    {experience_headline || "Experienced Professional"}
                </div>

                {upload_resume && resume_url ? (
                    <>
                    {/* <Button 
                        href={resume_url}
                        download
                        variant="primary"
                        className="btn-custom d-inline-flex align-items-center justify-content-center gap-2"
                    >
                        <i className="bi bi-download"></i> {button_text || "Download My Resume"}
                    </Button>

                    <a href={resume_url} download="MyExampleDoc" target='_blank'>
                        {/* <Button className={classes.navLink}>My Example Doc</Button> */}
                    {/* </a> */}

                    {/* <a href={resume_url} download="myFile">Download file</a> */} 

                    <Button
                        onClick={handleDownloadResume}
                        variant="primary"
                        className="btn-custom d-inline-flex align-items-center justify-content-center gap-2"
                    >
                        <i className="bi bi-download"></i> {button_text || "Download My Resume"}
                    </Button>

                    </>
                ) : '' }
            </div>
        </div>
    </section>
  );
};