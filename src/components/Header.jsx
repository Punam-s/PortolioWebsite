import React from "react";
import { Link } from "react-router-dom";

export const Header = () => {

    // Scroll to any section on link click
    const handleScroll = (id) => {
        const section = document.getElementById(id);
        const headerOffset = 60; // height of your sticky header
        if (section) {
            const elementPosition = section.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className="top-header position-sticky sticky-top">
            <nav className="navbar navbar-light bg-primary navbar-expand-md py-2" data-bs-theme="light" style={{ minHeight: "65px" }}>
                <div className="container-xl">
                    {/* Logo */}
                    <Link className="navbar-brand fs-3 fw-bold text-theme2 logo-wrapper text-center p-0" to={"/"}>
                        {/* <img src={require("../assets/images/logo.png")} alt="Logo" className="img-fluid" /> */}
                        <span>Portfolio</span>
                    </Link>

                    {/* Mobile toggle (targets offcanvas) */}
                    <button className="navbar-toggler border border-light shadow-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasTopHeader" aria-controls="offcanvasTopHeader">
                        <i className="bi bi-list fs-3 text-light"></i>
                    </button>

                    {/* Offcanvas menu with overlay */}
                    <div className="offcanvas bg-theme3 offcanvas-start border-0" tabIndex="-1" id="offcanvasTopHeader" aria-labelledby="offcanvasTopHeaderLabel">
                        <div className="offcanvas-header bg-primary">
                            <h5 className="offcanvas-title text-white">Menu</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                        </div>

                        <div className="offcanvas-body">
                            <ul className="navbar-nav menu-link-nav align-items-center justify-content-end flex-grow-1 row-gap-2 column-gap-4">
                                <li className="nav-item">
                                    <Link onClick={() => handleScroll("heroBannerSection")} className="nav-link p-0">Home</Link>
                                </li>
                                <li className="nav-item">
                                    <Link onClick={() => handleScroll("aboutSection")} className="nav-link p-0">About Us</Link>
                                </li>
                                <li className="nav-item">
                                    <Link onClick={() => handleScroll("servicesSection")} className="nav-link p-0">Services</Link>
                                </li>
                                <li className="nav-item">
                                    <Link onClick={() => handleScroll("skillsSection")} className="nav-link p-0">Skills</Link>
                                </li>
                                <li className="nav-item">
                                    <Link onClick={() => handleScroll("projectSection")} className="nav-link p-0">Project</Link>
                                </li>
                                <li className="nav-item">
                                    <Link onClick={() => handleScroll("contactSection")} className="nav-link bg-warning text-theme3 fw-medium rounded-pill px-3 py-2">
                                        Contact Us
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
};
