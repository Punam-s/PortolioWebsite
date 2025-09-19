import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Row, Col, Form } from 'react-bootstrap';
import MailIcon from '../assets/images/icons/mail-icon.svg';

export const ContactUs = () => {
    const navigate = useNavigate();

    return (
        <div className="ContactUs-Page">
            {/* Hero Banner Section */}
            <section className="hero-banner-section bg-primary d-flex align-items-center py-5 py-md-0">
                <div className="container-xl position-relative my-md-0">
                    <Row className="align-items-center g-4">
                        <Col md={6}>
                            <div className="content-wrapper text-center text-md-start">
                                <div className="hero-heading text-light lh-sm mb-3"><span className="text-warning">Contact</span> with us!</div>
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
                    <div className="heading-wrapper text-center mx-auto mb-5" style={{ maxWidth: '837px' }}>
                        <div className="section-heading mb-2 mb-xl-3"><span>Contact</span> us today!</div>
                        <div className="sub-title description">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        </div>
                    </div>
                    <Form className="form-wrapper mx-auto" style={{ maxWidth: '800px' }}>
                        <Row className="g-4">
                            <Col md={6}>
                                <Form.Group controlId="firstName">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control type="text" placeholder="Enter your first name" className="px-3" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group controlId="lastName">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control type="text" placeholder="Enter your last name" className="px-3" />
                                </Form.Group>
                            </Col>

                            <Col md={6}>
                                <Form.Group controlId="email">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" placeholder="Enter your email" className="px-3" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group controlId="phone">
                                    <Form.Label>Phone</Form.Label>
                                    <Form.Control type="text" placeholder="Enter your phone" className="px-3" />
                                </Form.Group>
                            </Col>

                            <Col xs={12}>
                                <Form.Group controlId="message" className="mb-4">
                                    <Form.Label>Message</Form.Label>
                                    <Form.Control as="textarea" rows={5} placeholder="Enter your message" className="px-3" />
                                </Form.Group>
                            </Col>
                        </Row>

                        <div className="btn-wrapper text-center pt-2">
                            <Button type="submit" variant='primary' className="btn-custom">Send</Button>
                        </div>
                    </Form>
                </div>
            </section>

            {/* IWT Section */}
            <section className="iwt-section pt-md-3 pt-xxl-extra-5 pb-5">
                <div className="container-xl mb-md-4">
                    <Row className="g-4 g-lg-5">
                        <Col md={6}>
                            <div className="item-wrapper h-100 position-relative rounded-4 overflow-hidden">
                                <img src={require('../assets/images/contact-img1.png')} className="img-fluid h-100 w-100 object-fit-cover rounded-4" alt="Practice Together" />
                                <div className="btn-wrapper bg-black bg-opacity-50 d-flex align-items-center justify-content-center position-absolute start-0 top-0 end-0 bottom-0 text-center">
                                    <Button variant='outline-light' className="btn-custom">Support</Button>
                                </div>
                            </div>
                        </Col>
                        <Col md={6}>
                            <div className="item-wrapper h-100 position-relative rounded-4 overflow-hidden">
                                <img src={require('../assets/images/practice-together.png')} className="img-fluid h-100 w-100 object-fit-cover rounded-4" alt="Practice Together" />
                                <div className="btn-wrapper bg-black bg-opacity-50 d-flex flex-column align-items-center justify-content-center position-absolute start-0 top-0 end-0 bottom-0 text-center">
                                    <div className="fs-2 fw-semibold text-white text-uppercase mb-4">Connect With Us</div>
                                    <div className="social-wrapper d-flex flex-wrap gap-5">
                                        <Link to={'tel:+911234567890'} target="_blank" rel="noopener noreferrer"><i className="bi bi-telephone fs-2 text-white"></i></Link>
                                        <Link to={'mailto:test@example.com'} target="_blank" rel="noopener noreferrer"><img src={MailIcon} alt='Mail Icon' className="img-fluid" style={{ width: '45px' }} /></Link>
                                        <Link to={'https://wa.me/'} target="_blank" rel="noopener noreferrer"><i className="bi bi-whatsapp fs-2 text-white"></i></Link>
                                    </div>
                                </div>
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
