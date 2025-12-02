import React, { useEffect } from "react";
// AOS Animation NPM
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.scss";

import { BrowserRouter, Route, Routes } from "react-router-dom";

// Main Layout and Pages
import { Layout } from "./components/layouts/Layout";
import { Home } from "./pages/Homepage/Home";
import { PageNotFound } from "./pages/PageNotFound";
import ScrollToTopOnRouteChange from "./components/ScrollToTopOnRouteChange";
import ScrollToTopButton from "./components/ScrollToTopButton";

function App() {
  // AOS Animations
    useEffect(() => {
        AOS.init({
            offset: 120,
            duration: 800,
            easing: "ease-in-out",
            // once: true
        }); // set options as needed
    }, []);

  return (
    <>
        <BrowserRouter>
            {/* When redirect to any page, page should load from top */}
            <ScrollToTopOnRouteChange />
            
                <Routes>
                    {/* Main Layout Routes */}
                    <Route path="/:employee_id" element={<Layout />}>
                        <Route index element={<Home />} />
                        {/* <Route path="about" element={<AboutUs />} /> */}
                        <Route path="*" element={<PageNotFound />} />
                    </Route>

                    <Route path="*" element={<PageNotFound />} />
                </Routes>

            <ScrollToTopButton /> {/* Manual button */}
        </BrowserRouter>
    </>
  );
}

export default App;
