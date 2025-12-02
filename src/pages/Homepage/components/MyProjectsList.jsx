import React from 'react';
import { Row, Col, Button } from "react-bootstrap";

// import Project1 from '../../../assets/images/practice-together.jpg';
// import Project2 from '../../../assets/images/practice-together.jpg';
// import Project3 from '../../../assets/images/practice-together.jpg';
// import Foodizo from '../../../assets/images/foodizo.png';
// import HealthSync from '../../../assets/images/health-sync.png';
// import Intenshape from '../../../assets/images/Intenshape.png';
// import Edupath from '../../../assets/images/edupath.png';
// import Shopora from '../../../assets/images/shopora.png';

// const projects = [
//     {
//         name: "Foodizo",
//         location: "Perth, Australia",
//         img: Foodizo,
//         description: "A food delivery app connecting users with local restaurants and home chefs. Built with React Native and Firebase for real-time order tracking."
//     },
//     {
//         name: "HealthSync",
//         location: "Aqaba, Jordan",
//         img: HealthSync,
//         description: "A wellness tracking app syncing health data from multiple devices. Provides fitness insights, diet plans, and AI-based health tips."
//     },
//     {
//         name: "Intenshape",
//         location: "Amman, Jordan",
//         img: Intenshape,
//         description: "We specialize in creating sustainable, modern villas that merge nature and architecture. IntenShape builds not just homes, but lasting experiences of living art."
//     },
//     {
//         name: "Shopora",
//         location: "Guangzhou, China",
//         img: Shopora,
//         description: "A responsive e-commerce platform for modern online stores. Includes product filters, secure checkout, and personalized recommendations."
//     },
//     {
//         name: "EduPath",
//         location: "Dubai, United Arab Emirates",
//         img: Edupath,
//         description: "A virtual learning hub that connects teachers and students globally. Offers live classes, assignments, and progress analytics in one platform."
//     },
//     {
//         name: "FinTrack",
//         location: "Casablanca, Morocco",
//         img: Project2,
//         description: "A personal finance web app to track expenses and visualize spending. Features interactive charts, savings goals, and monthly budget alerts."
//     },
// ];

export const MyProjectsList = ({ myProjects }) => {
    
    if (!myProjects || myProjects.length === 0) return null;

    const projectData = myProjects[0]; // you have one main section with categories
    const { heading, description, button_text, projects = [] } = projectData;

    return (

    <section>
        <div
            className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4"
            style={{ maxWidth: "800px" }}
        >
            <div className="hero-heading text-primary mb-2">
                <span>{heading}</span>
            </div>
            <div className="sub-title text-muted">
                {description}
            </div>
        </div>

        <Row className="gx-4 gy-4">
            {projects.map((project, index) => (

                <Col md={6} lg={4} key={index}>
                    <div data-aos="zoom-in" className="project-wrapper d-block border border-2 border-primary">

                        <div className="text-center overflow-hidden">
                            <div className="position-relative ratio ratio-16x9">
                                <img src={project?.project_image_url} className="img-fluid" alt={project?.project_name} />
                                <div className="overlay-description">
                                    {project?.project_description}
                                </div>
                            </div>
                            <div className="project-info text-center p-3">
                                <div className="project-name fs-18 fw-semibold text-primary text-capitalize">
                                    {project?.project_name}
                                </div>
                                <div className="project-location fs-14 text-muted text-capitalize">
                                    {project?.project_country}
                                </div>
                            </div>
                        </div>
                    </div>
                </Col>
            ))}
        </Row>

        <div className="btn-wrapper text-center mt-5">
            <Button
                variant="primary"
                className="btn-custom d-inline-flex align-items-center justify-content-center gap-2"
            >
                {button_text} <i className="bi bi-arrow-right"></i>
            </Button>
        </div>
        
    </section>

    );
};
