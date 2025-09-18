import React from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Form, InputGroup, Button } from 'react-bootstrap';

export const Footer = () => {
    return (
        <footer className="footer-wrapper bg-theme2 text-body py-5">
            <div className="container-xl my-md-3">
                <div className="content-wrapper mx-auto" style={{ maxWidth: '600px' }}>
                    <div className="logo-wrapper d-flex flex-column flex-sm-row flex-sm-wrap align-items-center justify-content-center gap-3 gap-sm-4 gap-md-5 mb-5 pb-xxl-4">
                        <img src={require('../assets/images/logo2.png')} alt="Footer Logo" className="img-fluid" style={{ width: '181px' }} />
                        <div className="label-title d-inline-flex fw-semibold text-white ps-4 ps-md-5">Learn English for work,<br /> school, and daily life.</div>
                    </div>
                    <div className="wrapper text-center">
                        <div className="subscribe-label fs-4 fw-medium mb-3">Subscribe to get our Newsletter</div>
                        <div className="d-flex flex-column flex-sm-row gap-2 gap-md-3 mb-5 pb-xxl-4">
                            <Form.Control type="email" className="bg-transparent text-theme4 rounded-pill shadow-none px-3 px-md-4 py-2" placeholder="Write your email here.." required />
                            <Button variant="primary" className="btn-custom btn-subscribe">Subscribe</Button>
                        </div>

                        <ul className="nav justify-content-center row-gap-2 gap-3 gap-md-4 mb-3">
                            <li className="nav-item pe-3 pe-md-4"><Link to={'/careers'} className="nav-link">Careers</Link></li>
                            <li className="nav-item pe-3 pe-md-4"><Link to={'/privacy-policy'} className="nav-link">Privacy Policy</Link></li>
                            <li className="nav-item pe-3 pe-md-4"><Link to={'/terms-condition'} className="nav-link">Terms & Condition</Link></li>
                        </ul>
                        <div className="copyright-text">© 2025 Yoospeak.</div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

