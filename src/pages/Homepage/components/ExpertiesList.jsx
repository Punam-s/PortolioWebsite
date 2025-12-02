import React from "react";
import { Row, Col } from "react-bootstrap";

export const ExpertiesList = ({ experties }) => {
    if (!experties || experties.length === 0) return null;

    const expertiseData = experties[0]; // you have one main section with categories
    const { heading, description, categories = [] } = expertiseData;

    //   const BASE_URL = "http://your-domain-or-localhost/public/"; // change to your API base path

    const colors = [
        "bg-primary",
        "bg-warning",
        "bg-danger",
        "bg-info",
        "bg-success",
        "bg-secondary",
    ];
    
    return (   
    <section>
        <div className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4" style={{ maxWidth: "800px" }} >
            <div className="hero-heading text-primary mb-2">
                {/* Area of <span>Expertise</span> */}
                {heading || "Area of Expertise"}
            </div>
            <div className="sub-title text-muted" dangerouslySetInnerHTML={{ __html: description }}></div>
        </div>

        <Row className="g-4">
            {categories.map((cat, index) => {
                const colorClass = colors[index % colors.length]; // repeat colors if more items

                return (
                    <Col sm={6} lg={4} key={cat.id}>
                        <div
                            data-aos={
                            index % 3 === 0
                                ? "slide-right"
                                : index % 3 === 1
                                ? "zoom-in-up"
                                : "slide-left"
                            }
                            className={`item-wrapper ${colorClass} bg-opacity-25 h-100 rounded-4 text-center px-3 px-md-4 py-5`}
                        >
                            <div className="icon text-center mb-4">
                            <img
                                // src={`${BASE_URL}${cat.category_logo}`}
                                src={cat?.category_logo_url ?? require("../../../assets/images/marketing.png")}
                                alt={cat.category_name}
                                className="img-fluid"
                                style={{ width: "100px" }}
                            />
                            </div>
                            <div className="title-name fs-4 fw-bold text-black mb-2">
                                {cat.category_name}
                            </div>
                            <div className="description text-muted" >
                                {cat.category_description}
                            </div>
                        </div>
                    </Col>
                );
            })}
            
            {/* <Col sm={6} lg={4}>
            <div
                data-aos="zoom-in-up"
                className={`item-wrapper ${colorClass} bg-opacity-25 h-100 rounded-4 text-center px-3 px-md-4 py-5`}
            >
                <div className="icon text-center mb-4">
                <img
                    // src={`${BASE_URL}${cat.category_logo}`}
                    src={require("../../../assets/images/ui-ux-design.png")}
                    alt="UI/UX Design"
                    className="img-fluid"
                    style={{ width: "100px" }}
                />
                </div>
                <div className="title-name fs-4 fw-bold text-black mb-2">
                UI/UX Design
                </div>
                <div className="description text-muted">
                With a user-first approach, I design intuitive and engaging
                interfaces that ensure smooth user journeys. My designs focus
                on both aesthetics and usability to deliver meaningful
                experiences.
                </div>
            </div>
            </Col>
            <Col sm={6} lg={4}>
            <div
                data-aos="slide-left"
                className="item-wrapper bg-danger bg-opacity-25 h-100 rounded-4 text-center px-3 px-md-4 py-5"
            >
                <div className="icon text-center mb-4">
                <img
                    src={require("../../../assets/images/app-design.png")}
                    alt="App Design"
                    className="img-fluid"
                    style={{ width: "100px" }}
                />
                </div>
                <div className="title-name fs-4 fw-bold text-black mb-2">
                App Design
                </div>
                <div className="description text-muted">
                I craft clean and functional mobile app designs that
                prioritize user engagement and intuitive navigation. Every
                screen is thoughtfully designed to deliver a seamless
                experience across devices.
                </div>
            </div>
            </Col>
            <Col sm={6} lg={4}>
            <div
                data-aos="slide-right"
                className="item-wrapper bg-success bg-opacity-25 h-100 rounded-4 text-center px-3 px-md-4 py-5"
            >
                <div className="icon text-center mb-4">
                <img
                    src={require("../../../assets/images/web-design.png")}
                    alt="Web Design"
                    className="img-fluid"
                    style={{ width: "100px" }}
                />
                </div>
                <div className="title-name fs-4 fw-bold text-black mb-2">
                Web Design
                </div>
                <div className="description text-muted">
                I design responsive, modern, and performance-optimized
                websites that reflect your brand and engage your audience.
                From wireframes to polished interfaces, I ensure every detail
                is aligned with your goals.
                </div>
            </div>
            </Col>
            <Col sm={6} lg={4}>
            <div
                data-aos="zoom-in-up"
                className="item-wrapper bg-theme3 bg-opacity-25 h-100 rounded-4 text-center px-3 px-md-4 py-5"
            >
                <div className="icon text-center mb-4">
                <img
                    src={require("../../../assets/images/software-development.png")}
                    alt="Web Development"
                    className="img-fluid"
                    style={{ width: "100px" }}
                />
                </div>
                <div className="title-name fs-4 fw-bold text-black mb-2">
                Web Development
                </div>
                <div className="description text-muted">
                I build responsive and high-performance web applications using
                modern technologies, ensuring accessibility, scalability,
                maintainability and proper functionality.
                </div>
            </div>
            </Col>
            <Col sm={6} lg={4}>
            <div
                data-aos="slide-left"
                className="item-wrapper bg-info bg-opacity-25 h-100 rounded-4 text-center px-3 px-md-4 py-5"
            >
                <div className="icon text-center mb-4">
                <img
                    src={require("../../../assets/images/e-commerce.png")}
                    alt="E-Commerce Design"
                    className="img-fluid"
                    style={{ width: "100px" }}
                />
                </div>
                <div className="title-name fs-4 fw-bold text-black mb-2">
                E-Commerce Design
                </div>
                <div className="description text-muted">
                I build user-friendly, secure, and conversion-focused
                e-commerce platforms that turn visitors into loyal customers.
                From product displays and checkout flows to payment
                integration and performance optimization.
                </div>
            </div>
            </Col> */}
        </Row>
    </section>
  );
};