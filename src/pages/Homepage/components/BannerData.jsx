import React from "react";
import { Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// If you prefer bundler-friendly imports for images, you can uncomment and import at top:
// import fbImg from '../../../assets/images/facebook.png';
// import xImg from '../../../assets/images/x.png';
// ... then use <img src={fbImg} />

export const BannerData = ({ banner = {}, openVideoModal, user = {} }) => {
    
    // defensive values so it doesn't blow up while banner loads
    const heading = banner?.heading ?? "Hello, It's me";
    const subheading = banner?.subheading ?? "your friendly developer";
    const description = banner?.description ?? "";
    // const image = banner?.banner_image ?? "";

    return (
    <Row className="align-items-center g-4">
        <Col md={6}>
            <div data-aos="slide-right" className="content-wrapper text-light text-center text-md-start">
                <div className="hero-heading text-light lh-sm mb-1">
                    {/* Hello, It's me <span className="text-warning">Ruchika</span> */}
                    {heading ?? "Hello, It's me"} <span className="text-warning">{user.first_name ?? ''}</span>
                </div>
                <div className="fs-4 fw-medium mb-3">
                    I am <span className="text-theme2">{subheading ?? ''}</span>
                </div>
                <div className="description mb-4">
                        {description ?? ''}
                </div>
                <div className="social-sec d-flex align-items-center justify-content-center justify-content-md-start gap-3 mb-4 pb-2">
                    { banner && banner.twitter ? (
                            <Link to={banner.twitter} target='_blank'>
                                <img src={require('../../../assets/images/x.png')} className="img-fluid" alt="X" />
                            </Link>
                        ) : ''
                    }
                    {/* // <Link to={"https://www.facebook.com/@kridemy?lang=en"} target='_blank'><img src={require('../../../assets/images/facebook.png')} className="img-fluid" alt="Facebook" /></Link> */}
                    
                    { banner && banner.instagram ? (
                            <Link to={banner.instagram} target='_blank'>
                                <img src={require('../../../assets/images/instagram.png')} className="img-fluid" alt="Instagram" />
                            </Link>
                        ) : ''
                    }

                    { banner && banner.linkedin ? (
                            <Link to={banner.linkedin} target='_blank'>
                                <img src={require('../../../assets/images/linkedin.png')} className="img-fluid" alt="Linkedin" />
                            </Link>
                        ) : ''
                    }

                    { banner && banner.reddit ? (
                            <Link to={banner.reddit} target='_blank'>
                                <img src={require('../../../assets/images/reddit.png')} className="img-fluid" alt="Reddit" />
                            </Link>
                        ) : ''
                    }

                </div>

                { banner && banner.button_text ? (
                    <div className="btn-wrapper">
                        <Button variant='warning' className="btn-custom" onClick={openVideoModal}>{banner.button_text} <i className="bi bi-arrow-right"></i></Button>
                    </div>
                    ) : ''
                }

            </div>
        </Col>
        
        <Col md={6}>
            
            <div data-aos="slide-left" className="img-wrapper text-center text-lg-end">
                <img src={ banner?.banner_image_url ?? require('../../../assets/images/hero-banner-img1.png')} alt="Banner" 
                    className="img-fluid animate-bounce-effect w-100" 
                    style={{ maxWidth: '480px' }} 
                />
            </div>

        </Col>
    </Row>
    );

};