import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Row, Col } from 'react-bootstrap';
import FileIcon from '../assets/images/icons/file-invoice.svg';
import CalendarIcon from '../assets/images/icons/calendar.svg';
import UserGroupIcon from '../assets/images/icons/user-group.svg';

export const AboutUs = () => {
    const navigate = useNavigate();

    return (
        <div className="AboutUs-Page">
            {/* Hero Banner Section */}
            <section className="hero-banner-section bg-primary d-flex align-items-center py-5 py-md-0">
                <div className="container-xl position-relative my-md-0">
                    <Row className="align-items-center g-4">
                        <Col md={6}>
                            <div className="content-wrapper text-center text-md-start">
                                <div className="hero-heading text-light lh-sm mb-3"><span className="text-warning">About</span> Yoospeak</div>
                                <div className="fs-4 text-white">Learn English for work, school, and daily life.</div>
                                <div className="wrapper mt-4 mt-xl-5 pt-xl-2 pt-xxl-5">
                                    <div className="fs-4 fw-semibold text-white mb-3">Download Yoospeak App</div>
                                    <div className="app-btn-wrapper d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                                        <Link className="text-md-end" to={'https://play.google.com/store/games'} target="_blank">
                                            <img src={require('../assets/images/play-store.png')} className="img-fluid rounded-3" alt='Google Play Store' />
                                        </Link>
                                        <Link to={'https://appstoreconnect.apple.com/login'} target="_blank">
                                            <img src={require('../assets/images/app-store.png')} className="img-fluid rounded-3" alt='App Store' />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </Col>
                        <Col md={6} className="text-center">
                            <div className="img-wrapper text-center">
                                <img src={require('../assets/images/about-hero-img.png')} alt="Banner" className="img-fluid w-100 mb-n4" />
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>

            {/* About Company Section */}
            <section className="about-cmpny-sec py-5">
                <div className="container-xl my-md-4">
                    <div className="heading-wrapper text-center mx-auto mb-5 pb-lg-5" style={{ maxWidth: '837px' }}>
                        <div className="section-heading mb-2 mb-xl-3"><span>About</span> Us</div>
                        <div className="fs-4 fw-semibold text-black mb-2">What is Yoospeak?</div>
                        <div className="sub-title description">
                            Yoospeak is an English learning app designed to help students succeed at work, in interviews, and in daily life.
                        </div>
                    </div>
                    <Row className="align-items-center gx-4 gx-xl-5 gy-5">
                        <Col md={6} lg={4}>
                            <div className="item-wrapper h-100 bg-white rounded-4 position-relative text-center mt-5 mt-lg-0 px-4 px-xxl-5 py-5">
                                <div className="icon bg-theme6 d-flex align-items-center justify-content-center mx-auto">
                                    <img src={FileIcon} alt="File Icon" className="img-fluid" />
                                </div>
                                <div className="fs-3 fw-medium text-theme1 mb-3">Mission</div>
                                <div className="sub-title">Make English simple and useful for everyone.</div>
                            </div>
                        </Col>

                        <Col md={6} lg={4}>
                            <div className="item-wrapper h-100 bg-white rounded-4 position-relative text-center mt-5 mt-lg-0 px-4 px-xxl-5 py-5">
                                <div className="icon bg-success d-flex align-items-center justify-content-center mx-auto">
                                    <img src={CalendarIcon} alt="Calendar Icon" className="img-fluid" />
                                </div>
                                <div className="fs-3 fw-medium text-theme1 mb-3">Vision</div>
                                <div className="sub-title">Build a global community of confident English speakers.</div>
                            </div>
                        </Col>

                        <Col md={6} lg={4}>
                            <div className="item-wrapper h-100 bg-white rounded-4 position-relative text-center mt-5 mt-lg-0 px-4 px-xxl-5 py-5">
                                <div className="icon bg-info d-flex align-items-center justify-content-center mx-auto">
                                    <img src={UserGroupIcon} alt="User Group Icon" className="img-fluid" />
                                </div>
                                <div className="fs-3 fw-medium text-theme1 mb-3">Teachers</div>
                                <div className="sub-title">Certified ESL instructors who guide learners step by step.</div>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>

            {/* Practice Together Section */}
            <section className="practice-together-section py-md-3 py-xxl-5">
                <div className="container-xl mb-5">
                    <div className="img-wrapper position-relative text-center">
                        <img src={require('../assets/images/practice-together.png')} className="img-fluid w-100 object-fit-cover rounded-4" alt="Practice Together" style={{ minHeight: '300px' }} />
                        <div className="heading-wrapper position-absolute w-100 top-50 start-50 translate-middle text-center mt-xl-n5 mx-auto p-3" style={{ maxWidth: '600px' }}>
                            <div className="fs-2 fw-semibold text-white text-uppercase mb-4">Practice Together, Learn Together</div>
                            <Button variant='warning' className="btn-custom">Learn More</Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
