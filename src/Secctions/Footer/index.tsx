import SocialHandles from "../../Components/SocialHandles";

import "./Footer.css";

const Footer = () => {
    return (
        <footer id="footer">
            <div className="spotlight" />
            <div className="container" >
                <article className="copyright">
                    <div className="footer-solical-links-container">
                        <SocialHandles />
                    </div>
                    <p className="text__muted">
                        Built with ❤️, caffeine, and code by Puli Raju – Frontend Developer
                    </p>
                </article>
            </div>
        </footer>
    )
}

export default Footer;