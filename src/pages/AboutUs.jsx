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
                                <div className="wrapper mt-4 mt-md-5 pt-xl-2 pt-xxl-5">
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
            <section className="about-cmpny-sec bg-secondary bg-opacity-10 py-5">
                <div className="container-xl my-md-4">
                    <div className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4" style={{ maxWidth: '837px' }}>
                        <div className="section-heading mb-2 mb-xl-3"><span>About</span> Us</div>
                        <div className="fs-4 fw-semibold text-black mb-2">What is Yoospeak?</div>
                        <div className="sub-title description">
                            Yoospeak is an English learning app designed to help students succeed at work, in interviews, and in daily life.
                        </div>
                    </div>
                    <Row className="align-items-center g-xl-5">
                        <Col lg={4}>
                            <div className="item-wrapper bg-white rounded-4 position-relative text-center p-4 p-xl-5">
                                <div className="icon bg-theme6 d-flex align-items-center justify-content-center mx-auto">
                                    <img src={FileIcon} alt="File Icon" className="img-fluid" />
                                </div>
                                <div className="fs-3 fw-medium text-theme1 mb-2">Mission</div>
                                <div className="sub-title">Make English simple and useful for everyone.</div>
                            </div>
                        </Col>

                        <Col lg={4}>
                            <div className="item-wrapper bg-white rounded-4 position-relative text-center p-4 p-xl-5">
                                <div className="icon bg-success d-flex align-items-center justify-content-center mx-auto">
                                    <img src={FileIcon} alt="File Icon" className="img-fluid" />
                                </div>
                                <div className="fs-3 fw-medium text-theme1 mb-2">Vision</div>
                                <div className="sub-title">Build a global community of confident English speakers.</div>
                            </div>
                        </Col>

                        <Col lg={4}>
                            <div className="item-wrapper bg-white rounded-4 position-relative text-center p-4 p-xl-5">
                                <div className="icon bg-info d-flex align-items-center justify-content-center mx-auto">
                                    <img src={FileIcon} alt="File Icon" className="img-fluid" />
                                </div>
                                <div className="fs-3 fw-medium text-theme1 mb-2">Teachers</div>
                                <div className="sub-title">Certified ESL instructors who guide learners step by step.</div>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
        </div>
    )
}
