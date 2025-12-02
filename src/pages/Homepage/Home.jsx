import React, { useState, useEffect, useContext } from "react";
import "./Home.scss";
// import { Row, Col, Form, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import axios from "axios";

import { MyProjectsList } from "./components/MyProjectsList"; //new code 7-11-2025
import { BannerData } from "./components/BannerData"; //new code 7-11-2025
import { AboutUsData } from "./components/AboutUsData"; //new code 7-11-2025
import { ExpertiesList } from "./components/ExpertiesList"; //new code 7-11-2025
import { SkillList } from "./components/SkillList"; //new code 7-11-2025
import { ContactUs } from "./components/ContactUs"; //new code 7-11-2025

import { PortfolioContext } from "../../context/PortfolioContext"; //new code 7-11-2025

import { VideoModal } from "./components/VideoModal";

// import { getPortfolioData } from "../../api/api"; // Import the API function // new code 7-11-2025

export const Home = () => {

    const BASE_URL = "http://localhost/ProjectPortfolio/PortfolioAdminPanelBackend/public/api";

    const { employee_id } = useParams(); // ✅ Hook called at top-level

    // Video Modal Popup
    const [showVideoModal, setShowVideoModal] = useState(false);
    const openVideoModal = () => setShowVideoModal(true);
    const closeVideoModal = () => setShowVideoModal(false);

    const [banner, setBanner] = useState(null);
    const [aboutUs, setAboutUs] = useState(null);
    const [experties, setExperties] = useState([]); // new code
    const [mySkills, setMySkills] = useState([]); // new code
    const [myProjects, setProjects] = useState([]);
    const [contactData, setContact] = useState([]);
    const [userData, setUser] = useState([]);

    const [loading, setLoading] = useState(true);

    // for footer
    const { setFooterData, setUserData, setBannerData } = useContext(PortfolioContext);
    
    // Fetch data from API on page load
    useEffect(() => {
        fetchAllData(employee_id); // pass ID
    }, []);

    const fetchAllData = async (employee_id) => {
        
        try {

            setLoading(true);

            // const response = await getPortfolioData(); // Laravel API call
            // const response = await axios.get(`${BASE_URL}/portfolio`, {
            //     params: { employee_id }
            // }); // Laravel API call

            // const response = await axios.get('http://localhost/ProjectPortfolio/PortfolioAdminPanelBackend/public/api/portfolio/1');
            // const response = await axios.get(`${BASE_URL}/portfolio`, {
            //     params: { employee_id }
            // });

            // const employee_id = 1;
            
            const response = await axios.get(`${BASE_URL}/portfolio/${employee_id}`);
            
            // Defensive: check common shapes and fallbacks
            // Common API structures: { data: {...} } or { data: { banner: {...}, projects: [...] } }
            const resData = response?.data ?? response;

            if (resData?.data) {
                // e.g. response.data.data.banner or response.data.data.projects
                const inner = resData.data;
                // console.log(inner.skills, "my skills");

                setBanner(inner.banner ?? inner); // if banner field exists use it else set whole inner
                setAboutUs(inner.about_us ?? inner); // if banner field exists use it else set whole inner
                setExperties(inner.experties  ?? inner.experties  ?? []);
                setMySkills(inner.my_skills  ?? inner.my_skills  ?? []);
                setProjects(inner.projects ?? inner.projects ?? []); // try likely fields
                setContact(inner.contact ?? inner.contactus ?? null);

                // for footer
                setFooterData(inner.contact ?? null);
                setUserData(inner.user ?? null);
                setBannerData(inner.banner ?? null);

                setUser(inner.user ?? inner);
            } else {
                // fallback: response.data might already be the payload
                setBanner(resData.banner ?? null);
                setAboutUs(resData.about_us ?? null);
                setExperties(resData.experties  ?? resData.experties ?? []);
                setMySkills(resData.my_skills  ?? resData.mySkills ?? []);
                setProjects(resData.projects ?? resData.projects ?? []);
                setContact(resData.contact ?? resData.contactus ?? null );

                // for footer
                setFooterData(resData.contact ?? null);
                setUserData(resData.user ?? null);
                setBannerData(resData.banner ?? null);

                setUser(resData.user ?? null);
            }
        } catch (error) {
            console.error("Error fetching projects:", error);
            setLoading(false);
        } finally {
            setLoading(false);
        }
    };

    // ⛔ Show loader until ALL content has loaded
    if (loading) {
        return (
            <>
            <div className="full-page-loader d-flex justify-content-center align-items-center">
                <div className="spinner-border text-primary" style={{ width: "4rem", height: "4rem" }}>
                </div>
            </div>
            </>
        );
    };

    return (
        <div className="home-page">
            {/* Hero Banner Section */}
            { banner && banner.heading !== null ? (
                <section id="heroBannerSection" className="hero-banner-section bg-primary d-flex align-items-center py-5 py-md-0">
                    <div className="container-xl position-relative my-md-0">
                        {/* pass openVideoModal so BannerData can open popup */}
                        <BannerData banner={banner} openVideoModal={openVideoModal}  user = {userData} />
                    </div>

                    <VideoModal show={showVideoModal} onClose={closeVideoModal} banner={banner} />
                </section>
                )
            : null}

            {/* About Section */}
            { aboutUs ? (
                <section id="aboutSection" className="about-section bg-light py-5">
                    <div className="container-xl my-md-4">
                        <AboutUsData aboutUs={aboutUs} />
                    </div>
                </section>
                ) : null
            }

            {/* Our Serviecs Section */}
            { experties && experties.heading !== null && experties.description !== null ? (
            <section
                id="servicesSection"
                className="our-services-section bg-primary bg-opacity-10 py-5"
            >
                <div className="container-xl my-md-4">
                    <ExpertiesList experties={experties} />
                </div>
            </section>
            ) : null}

            {/* My Skills Section */}
            { mySkills && mySkills.heading !== null && mySkills.description !== null ? (
            <section id="skillsSection" className="my-skills-section bg-white py-5">
                <div className="container-xl my-md-3 position-relative">
                    <SkillList mySkills={mySkills} />
                </div>
            </section>
            ) : null}

            {/* My Projects Section */}
            { myProjects ? (
            <section
                id="projectSection"
                className="my-projects-section bg-success bg-opacity-10 py-5"
            >
                <div className="container-xl my-md-3 position-relative">
                    
                    <MyProjectsList myProjects = {myProjects} />
                    
                </div>
            </section>
            ) : null}

            {/* Contact Us Section */}
            <section
                id="contactSection"
                className="get-in-touch-section overlay-wrapper py-5"
            >
                <div className="container-xl my-md-3">
                    <ContactUs contactData = {contactData} user = {userData} />
                </div>
                
            </section>
        </div>
    );
};
