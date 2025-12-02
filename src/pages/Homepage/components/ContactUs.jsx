import React, { useState } from "react";
import { Row, Col, Button, Form } from 'react-bootstrap';
import axios from "axios";
// import { Link } from 'react-router-dom';

// If you prefer bundler-friendly imports for images, you can uncomment and import at top:
// import fbImg from '../../../../assets/images/facebook.png';
// import xImg from '../../../../assets/images/x.png';
// ... then use <img src={fbImg} />

export const ContactUs = ({ contactData = {} , user = {} }) => {

    const BASE_URL = "http://localhost/ProjectPortfolio/PortfolioAdminPanelBackend/public/api";
    const user_id = user.id;
    
    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
        contact_number: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState({ type: "", message: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // ADD or UPDATE API
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setAlert({ type: "", message: "" });

        try {
            const response = await axios.post(`${BASE_URL}/contact/message`, {
                user_id,
                ...form
            });

            if (response.data.status) {
                setAlert({ type: "success", message: "Message submitted successfully!" });
                setForm({
                    first_name: "",
                    last_name: "",
                    email: "",
                    contact_number: "",
                    message: ""
                });
            }
        } catch (error) {
            if (error.response?.data?.errors) {
                const errors = error.response.data.errors;
                const firstField = Object.keys(errors)[0];
                setAlert({ type: "danger", message: errors[firstField][0] });
            } else {
                setAlert({ type: "danger", message: "Something went wrong!" });
            }
        }

        setLoading(false);
    };

    return (
        <>
            <div
                data-aos="zoom-in-up"
                className="content-wrapper bg-primary bg-opacity-50 position-relative border border-2 border-warning rounded-4 mx-auto p-3 px-md-5 py-5"
                style={{ maxWidth: "900px" }}
            >
                {alert.message && (
                    <div className={`alert alert-${alert.type}`}>{alert.message}</div>
                )}

                <div
                    className="heading-wrapper text-center mx-auto mb-4 mb-md-5"
                    style={{ maxWidth: "837px" }}
                >
                    <div className="main-heading text-white mb-2">
                        <span>{contactData?.heading ?? "Get In Touch Today!"}</span>
                    </div>
                    <div className="description text-white">
                        {contactData?.description ?? 'Feel free to reach out for collaborations, inquiries, or any questions.'}
                    </div>
                </div>

                <Form
                    className="form-wrapper mx-auto"
                    style={{ maxWidth: "900px" }}
                    onSubmit={handleSubmit}
                >
                    <Row className="g-4">
                        <Col md={6}>
                            <Form.Group controlId="firstName">
                                <Form.Label className="text-warning">First Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="first_name"
                                    value={form.first_name}
                                    onChange={handleChange}
                                    placeholder="Enter your first name"
                                    className="px-3"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group controlId="lastName">
                                <Form.Label className="text-warning">Last Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="last_name"
                                    value={form.last_name}
                                    onChange={handleChange}
                                    placeholder="Enter your last name"
                                    className="px-3" required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group controlId="email">
                                <Form.Label className="text-warning">Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="px-3"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group controlId="phone">
                                <Form.Label className="text-warning">Phone</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="contact_number"
                                    value={form.contact_number}
                                    onChange={handleChange}
                                    placeholder="Enter your phone"
                                    className="px-3"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col xs={12}>
                            <Form.Group controlId="message" className="mb-4">
                                <Form.Label className="text-warning">Message</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={5}
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Enter your message"
                                    className="px-3"
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className="btn-wrapper text-center pt-2">
                        <Button type="submit" variant="warning" className="btn-custom">
                            {loading ? "Sending..." : contactData?.button_text ?? "Send Message"}
                            <i className="bi bi-arrow-right ms-2"></i>
                        </Button>
                    </div>
                </Form>
            </div>
        </>
    );
};
