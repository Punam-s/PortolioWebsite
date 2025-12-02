import React, { useState, useEffect } from "react";
// import { Button } from "react-bootstrap";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button after scrolling down
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <div onClick={scrollToTop} className="scroll-to-top-btn bg-success border border-2 border-light border-opacity-25 d-flex align-items-center justify-content-center position-fixed bottom-0 end-0 rounded-circle pointer m-4 z-3" style={{ height: '42px', width: '42px' }}>
          <i className="bi bi-arrow-up-short animate-bounce-effect fs-4 text-light lh-1"></i>
        </div>
      )}
    </>
  );
};

export default ScrollToTopButton;
