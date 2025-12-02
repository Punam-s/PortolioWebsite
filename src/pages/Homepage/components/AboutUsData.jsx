import React from "react";
import { Row, Col, Button } from 'react-bootstrap';
// import { Link } from 'react-router-dom';

// If you prefer bundler-friendly imports for images, you can uncomment and import at top:
// import fbImg from '../../../../assets/images/facebook.png';
// import xImg from '../../../../assets/images/x.png';
// ... then use <img src={fbImg} />

export const AboutUsData = ({ aboutUs = {} }) => {
    
    const handleScroll = (id) => {
        const section = document.getElementById(id);
        const headerOffset = 60; // height of your sticky header
        if (section) {
            const elementPosition = section.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };
    
    return (
    <Row className="align-items-center gx-4 gy-5">
        <Col lg={7}>
            <div data-aos="flip-left" className="content-wrapper">
                <div className="label-heading text-theme5 fw-medium mb-2">
                    <span className="badge text-bg-success rounded-1">About Me</span>
                </div>
                <div className="main-heading text-primary mb-3">
                    {aboutUs?.badge_label ?? "I'm Professional " }  <span>{ aboutUs?.heading ?? '' }</span>
                </div>
                <div className="our-mission-wrapper mb-4">
                    {/* <p className="mb-3">
                        I am a skilled web designer with over 5 years of experience in the
                        industry. My passion lies in creating captivating website designs
                        and implementing them through frontend development. I take pride in
                        staying up-to-date with current design trends and leveraging my
                        creativity to produce visually appealing and user-friendly websites.
                        Throughout my career,
                    </p>
                    <p>
                        I have developed a deep understanding of user experience (UX) and
                        user interface (UI) principles. By putting myself in the shoes of
                        the end-users, I strive to create intuitive and seamless browsing
                        experiences.
                    </p> */}

                    {/* Render HTML safely */}
                    <div className="description mb-4" dangerouslySetInnerHTML={{ __html: aboutUs?.description ?? null }}></div>
                </div>
                <div className="d-inline-flex flex-wrap gap-2 mb-4">
                    <div
                        className="bg-primary bg-opacity-10 rounded-3 text-center flex-fill px-4 py-3"
                        style={{ minWidth: "170px" }}
                    >
                        <div className="value fs-4 fw-bold text-primary lh-1 mb-1">
                            {aboutUs?.total_experience ?? 0} Years
                        </div>
                        <div className="label fs-14 text-secondary">Total Experience</div>
                    </div>
                    <div
                        className="bg-primary bg-opacity-10 rounded-3 text-center flex-fill px-4 py-3"
                        style={{ minWidth: "170px" }}
                    >
                        <div className="value fs-4 fw-bold text-primary lh-1 mb-1">
                            { aboutUs?.projects_completed + "+" ?? 0 }
                        </div>
                        <div className="label fs-14 text-secondary">Projects Completed</div>
                    </div>
                    <div
                        className="bg-primary bg-opacity-10 rounded-3 text-center flex-fill px-4 py-3"
                        style={{ minWidth: "170px" }}
                    >
                        <div className="value fs-4 fw-bold text-primary lh-1 mb-1"> { aboutUs?.happy_clients + "+" ?? 0 }</div>
                        <div className="label fs-14 text-secondary">Happy Clients</div>
                    </div>
                </div>

                <div className="btn-wrapper pt-2">
                    <Button variant="primary" onClick={() => handleScroll("projectSection")} className="btn-custom">
                        View Projects <i className="bi bi-arrow-right"></i>
                    </Button>
                </div>
            </div>
        </Col>
        <Col lg={5}>
        <div
            data-aos="zoom-in"
            className="right-section img-wrapper position-relative text-center text-lg-end"
        >
            <img
                src={ aboutUs?.banner_image_url ?? require("../../../assets/images/about-image-2.png")}
                className="img-fluid animate-bounce-effect border border-5 border-primary rounded-circle mx-auto"
                alt=""
                style={{ width: "350px" }}
            />
            {/* <div className="animated-img-wrapper position-absolute bottom-0 end-0">
                                <img src={require('../../../assets/images/about-image-1.png')} className="img-fluid " alt="" />
                                <span className="animation-div"></span>
                                </div> */}
        </div>
        </Col>
    </Row>
    );
};
