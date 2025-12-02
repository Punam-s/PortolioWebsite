import React from "react";
import { Button, Modal } from "react-bootstrap";

export const VideoModal = ({ show, onClose, banner }) => {
    const closeVideo = () => {
        const video = document.getElementById("modalVideo");
        if (video) {
            video.pause();
            video.currentTime = 0;
        }

        if (typeof onClose === "function") {
            onClose(); // ✅ Only call if it’s actually a function
        }
    };

    return (
        <Modal show={show} onHide={closeVideo} centered size="lg" backdrop="static" aria-labelledby="video-modal" >
            <Modal.Body>
                {/* <div className="fs-3 fw-bold text-primary text-center mb-3">React App Demo</div> */}
                <div className="border border-2 border-secondary ratio ratio-16x9 rounded-3 overflow-hidden mb-4">
                    <video
                        id="modalVideo" // ✅ Add this ID so we can target it
                        className="w-100"
                        controls
                        autoPlay
                        src={ banner?.modal_video_url ?? require("../../../assets/videos/demo-video.mp4")}
                        type="video/mp4"
                    />
                </div>

                <div className="btn-wrapper text-center">
                    <Button variant="danger" className="px-5 py-2" onClick={closeVideo}>Cancel</Button>
                </div>
            </Modal.Body>
        </Modal>
    );
};
