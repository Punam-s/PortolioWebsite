import React from 'react';
import "./Home.scss";
import { Row, Col, Button } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';

export const Home = () => {
  const navigate = useNavigate();
  const userInfo = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;



  return (
    <div className="home-page">
      {/* Hero Banner Section */}
      <section className="hero-banner-section bg-primary d-flex align-items-center py-5 py-md-0">
        <div className="container-xl position-relative my-md-0">
          <Row className="align-items-center g-4">
            <Col md={6}>
              <div className="content-wrapper text-center text-md-start">
                <div className="hero-heading text-light lh-sm mb-3"><span className="text-warning">Welcome</span> to Yoospeak App</div>
                <div className="fs-4 text-white">Learn English for work, school, and daily life.</div>
                <div className="wrapper mt-4 mt-md-5 pt-xl-2 pt-xxl-5">
                  <div className="fs-4 fw-semibold text-white mb-3">Download Yoospeak App</div>
                  <div className="app-btn-wrapper d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                    <Link className="text-md-end" to={'https://play.google.com/store/games'} target="_blank">
                      <img src={require('../../assets/images/play-store.png')} className="img-fluid rounded-3" alt='Google Play Store' />
                    </Link>
                    <Link to={'https://appstoreconnect.apple.com/login'} target="_blank">
                      <img src={require('../../assets/images/app-store.png')} className="img-fluid rounded-3" alt='App Store' />
                    </Link>
                  </div>
                </div>
              </div>
            </Col>
            <Col md={6} className="text-center">
              <div className="img-wrapper text-center">
                <img src={require('../../assets/images/hero-banner-img1.png')} alt="Banner" className="img-fluid w-100 mb-n4" />
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Our Features Section */}
      <section className="our-feature-section py-5">
        <div className="container-xl">
          <div className="heading-wrapper text-center mx-auto mb-4 pb-2 pb-md-4" style={{ maxWidth: '600px' }}>
            <div className="section-heading mb-2 mb-xl-3">Our <span className="text-success">Features</span></div>
            <div className="sub-title">Find the Right Class for You</div>
          </div>

          <Row className="align-items-center g-4 g-lg-5">
            <Col md={6}>
              <div className="left-section">
                <div className="img-wrapper position-relative text-center">
                  <img src={require('../../assets/images/our-feature.png')} className="img-fluid animate-bounce mx-auto" alt="Our Feature" />
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className="right-section text-center text-md-start">
                <div className="main-heading mb-3">Browse <span>available</span> classes (date & time).</div>
                <div className="sub-title">Reserve your spot.</div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Meet Teacher Section */}
      <section className="meet-teacher-section py-5">
        <div className="container-xl">
          <Row className="align-items-center flex-column-reverse flex-md-row g-4 g-lg-5">
            <Col md={6}>
              <div className="right-section text-center text-md-start">
                <div className="main-heading mb-3"><span>Meet</span> teachers and see their profiles</div>
                <div className="sub-title">Enter the classroom.</div>
              </div>
            </Col>
            <Col md={6}>
              <div className="left-section">
                <div className="img-wrapper position-relative text-center">
                  <img src={require('../../assets/images/meet-teacher.png')} className="img-fluid animate-bounce mx-auto" alt="Meet Teacher" />
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Join Live Section */}
      <section className="our-feature-section py-5">
        <div className="container-xl">
          <Row className="align-items-center g-4 g-lg-5">
            <Col md={6}>
              <div className="left-section">
                <div className="img-wrapper position-relative text-center">
                  <img src={require('../../assets/images/join-live-session.png')} className="img-fluid animate-bounce mx-auto" alt="Join Live Sessions" />
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className="right-section text-center text-md-start">
                <div className="main-heading mb-3"><span>Join live</span> sessions & watch recordings later.</div>
                <div className="sub-title">Replay past sessions.</div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Choose 1 To 1 Section */}
      <section className="one-to-one-section py-5">
        <div className="container-xl">
          <Row className="align-items-center flex-column-reverse flex-md-row g-4 g-lg-5">
            <Col md={6}>
              <div className="right-section text-center text-md-start">
                <div className="main-heading mb-3"><span>Choose 1-on-1</span> or group classes.</div>
                <div className="sub-title">View teacher list.</div>
              </div>
            </Col>
            <Col md={6}>
              <div className="left-section">
                <div className="img-wrapper position-relative text-center">
                  <img src={require('../../assets/images/one-on-one.png')} className="img-fluid animate-bounce mx-auto" alt="Choose One To One" />
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Practice Together Section */}
      <section className="practice-together-section py-5">
        <div className="container-xl">
          <div className="img-wrapper position-relative text-center">
            <img src={require('../../assets/images/practice-together.png')} className="img-fluid w-100 object-fit-cover rounded-4" alt="Practice Together" style={{minHeight:'300px'}} />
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
