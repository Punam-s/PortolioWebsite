import React, { useContext  } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col } from 'react-bootstrap';
import { PortfolioContext } from "../context/PortfolioContext";

export const Footer = () => {

    const { footerData, userData, banner } = useContext(PortfolioContext);

    console.log(123, footerData, userData, banner);
    // Smooth scroll function
    const handleScroll = (id) => {
        const section = document.getElementById(id);
        if (section) {
            // Smooth scroll to section
            section.scrollIntoView({ behavior: "smooth" });
        }
    };
    return (
        <footer className="footer-wrapper fs-14 bg-theme3 text-theme4">
            <div className="container-xl py-5">
                <Row className="gx-3 gy-4">
                    <Col md={12} lg={4}>
                        <div className="wrapper text-center text-md-start mx-auto mx-md-0" style={{ maxWidth: '380px' }}>
                            <div className="menu-header fs-5 fw-semibold text-warning mb-3">{footerData?.footer_title  ?? ''}</div>
                            <div className="description fs-14 mb-3">
                                {footerData?.footer_description  ?? ''}
                            </div>
                            <div className="social-sec d-flex align-items-center justify-content-center justify-content-md-start gap-3 mb-2">
                                {/* { banner && banner.twitter ? (
                                    <Link to={"https://www.facebook.com/"} 
                                        target='_blank'><img src={require('../assets/images/facebook.png')} 
                                        className="img-fluid" alt="Facebook" 
                                    /></Link>
                                ) : ''} */}

                                { banner && banner.twitter ? (
                                <Link to={banner.twitter} target='_blank'><img src={require('../assets/images/x.png')} className="img-fluid" alt="X" /></Link>
                                ) : ''}

                                { banner && banner.instagram ? (
                                <Link to={banner.instagram} target='_blank'><img src={require('../assets/images/instagram.png')} className="img-fluid" alt="Instagram" /></Link>
                                ) : ''}

                                { banner && banner.linkedin ? (
                                <Link to={banner.linkedin} target='_blank'><img src={require('../assets/images/linkedin.png')} className="img-fluid" alt="Linkedin" /></Link>
                                ) : '' }

                                { banner && banner.reddit ? (
                                <Link to={"https://www.reddit.com/"} target='_blank'><img src={require('../assets/images/reddit.png')} className="img-fluid" alt="Reddit" /></Link>
                                ) : '' }
                            </div>
                        </div>
                    </Col>
                    <Col md={3} lg={2}>
                        <div className="wrapper text-center text-md-start">
                            <div className="menu-header fs-5 fw-semibold text-warning mb-3">Quick Links</div>
                            <ul className="nav flex-column gap-2">
                                <li className="nav-item"><Link onClick={() => handleScroll("heroBannerSection")} className="nav-link">Home</Link></li>
                                <li className="nav-item"><Link onClick={() => handleScroll("aboutSection")} className="nav-link">About Us</Link></li>
                                <li className="nav-item"><Link onClick={() => handleScroll("servicesSection")} className="nav-link">Services</Link></li>
                                <li className="nav-item"><Link onClick={() => handleScroll("skillsSection")} className="nav-link">Skills</Link></li>
                                {/* <li className="nav-item"><Link to={'#'} className="nav-link">Privacy Policy</Link></li> */}
                            </ul>
                        </div>
                    </Col>
                    <Col md={3} lg={2}>
                        <div className="wrapper text-center text-md-start">
                            <div className="menu-header fs-5 fw-semibold text-warning mb-3">Explore</div>
                            <ul className="nav flex-column gap-2">
                                <li className="nav-item"><Link onClick={() => handleScroll("projectSection")} className="nav-link">Projects</Link></li>
                                <li className="nav-item"><Link onClick={() => handleScroll("contactSection")} className="nav-link">Contact Us</Link></li>
                                {/* <li className="nav-item"><Link to={'#'} className="nav-link">FAQ's</Link></li>
                                <li className="nav-item"><Link to={'#'} className="nav-link">Terms and Condition</Link></li>
                                <li className="nav-item"><Link to={'#'} className="nav-link">For Student</Link></li> */}
                            </ul>
                        </div>
                    </Col>
                    <Col md={6} lg={4}>
                        <div className="wrapper text-center text-md-start mx-auto mx-md-0" style={{ maxWidth: '450px' }}>
                            <div className="menu-header fs-5 fw-semibold text-warning mb-3">Our Newsletter</div>
                            {/* <Form className="mb-3">
                                <Form.Group> */}
                                    {/* <Form.Label controlId="subscribe">Subscribe Now</Form.Label> */}
                                    {/* <InputGroup>
                                        <Form.Control type="email" placeholder="Write your email here.." required />
                                        <Button variant="primary">Subscribe</Button>
                                    </InputGroup> */}
                                {/* </Form.Group>
                            </Form> */}

                            <div className="contact-number mb-2">
                                <Link to={'tel:{footerData?.footer_phone ?? ""}'} className="d-inline-flex align-items-center gap-2 text-theme4 text-decoration-none">
                                    <i className="bi bi-telephone-fill fs-16 text-theme2 lh-1"></i> {footerData?.footer_phone ?? ''}
                                </Link>
                            </div>
                            <div className="contact-email mb-2">
                                <Link to={'mailto:{footerData?.footer_email ?? "" }'} className="d-inline-flex align-items-center gap-2 text-theme4 text-decoration-none">
                                    <i className="bi bi-envelope-fill fs-16 text-theme2 lh-1"></i> {footerData?.footer_email ?? ''}
                                </Link>
                            </div>
                            <div className="contact-address d-inline-flex align-items-center gap-2">
                                <i className="bi bi-geo-alt-fill fs-16 text-theme2 lh-1"></i> {footerData?.footer_location ?? ''}
                            </div>
                        </div>
                    </Col>
                </Row>
            </div>

            <div className="copyright-sec bg-primary py-3">
                <div className="container">
                    <div className="copyright-wrapper fs-14 fw-medium text-center text-warning">
                        <div className="copyright-text">© Copyright ${new Date().getFullYear()}. All rights reserved.</div>
                        {/* <div className="designedBy">Web design by Sham Insights LLC.</div> */}
                    </div>
                </div>
            </div>
        </footer>
    )
}

