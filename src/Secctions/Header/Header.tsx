import { me } from "../../assets";
import SocialHandles from "../../Components/SocialHandles";
import Points from "../../Components/Points";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { FaDownload } from "react-icons/fa6";

import "./Header.css";

const Header = () => {
    const container: any = useRef();

    useGSAP(() => {
        gsap.timeline({ delay: 0.3 })
            .from(".header-content", { opacity: 0, y: 20, duration: 0.8 })
            .from(".me-container", { opacity: 0, scale: 0.8, duration: 0.7 }, "-=0.4")
            .from(".tech-badges .badge", {
                opacity: 1,
                y: 20,
                stagger: 0.15,
                duration: 0.5
            }, "-=0.3")
            .from(".header-buttons", { opacity: 0, y: 20, duration: 0.6 }, "-=0.2")
            .from(".points .point", { opacity: 0, x: -30, stagger: 0.3 }, "-=0.2");
    }, { scope: container });

    return (
        <section id="header" className="bg__secondary header-section" ref={container}>
            <div className="header-background">
                <div className="floating-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                    <div className="shape shape-4"></div>
                </div>
                <div className="gradient-overlay"></div>
            </div>

            <div className="container">
                <div className="header-grid">
                    <div className="header-content">
                        <div className="greeting">
                            <span className="wave">👋</span>
                            <h2 className="sub-title">Hello, I'm Puli Raju</h2>
                        </div>

                        <h1 className="main-title">
                            <span className="title-line-header">Front-End Developer</span>
                            <span className="title-line-header accent">& Poker Game Specialist</span>
                        </h1>

                        <p className="description">
                            I specialize in crafting immersive real-time poker games using React and Konva,
                            and developing responsive websites with Angular. With expertise in WebSocket
                            communication and cross-platform deployment via Cordova, I create seamless
                            gaming experiences and scalable web applications that prioritize performance
                            and user engagement.
                        </p>

                        <div className="header-buttons">
                            <a
                                href="/PuliRaju_Resume.pdf"
                                download
                                className="download-btn"
                                aria-label="Download Puli Raju Resume as PDF"
                            >
                                <FaDownload className="btn-icon" aria-hidden="true" />
                                <span>Download Resume</span>
                            </a>
                            <SocialHandles />
                        </div>
                    </div>

                    <div className="me-container">
                        <div className="image-wrapper">
                            <img src={me} alt="Puli Raju" />
                            <div className="image-border"> </div>
                            <div className="status-indicator">
                                <div className="pulse-dot"></div>
                                <span>Available for work</span>
                            </div>
                        </div>
                    </div>
                </div>
                <Points />
            </div>
        </section>
    );
}

export default Header;