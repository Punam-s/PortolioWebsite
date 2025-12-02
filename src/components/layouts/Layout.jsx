import React, { useState } from 'react';
import { Header } from '../Header';
import { Outlet } from "react-router-dom";
import {Footer} from '../Footer';
import { PortfolioContext } from "../../context/PortfolioContext";
export const Layout = () => {

    const [footerData, setFooterData] = useState({});
    const [banner, setBannerData] = useState({});
    const [userData, setUserData] = useState({});

    return (
        <>
        <PortfolioContext.Provider value={{ footerData, setFooterData, userData, setUserData, banner, setBannerData }}>
            {/* Common Menubar Component */}
            <Header />

            <div className="main-content-wrapper">
                <Outlet />
            </div>

            <Footer />
        </PortfolioContext.Provider>
        </>
    )
}
