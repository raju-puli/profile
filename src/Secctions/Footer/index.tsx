import SocialHandles from "../../Components/SocialHandles";

import "./Footer.css";

const Footer = () => {
    return (
        <footer id="footer">
            <div className="spotlight_1 spotlight-pink" style={{ top: '-100px', left: '-100px' }} />
            <div className="spotlight_1 spotlight-cyan" style={{ left: '0', right: '0', margin: 'auto' }} />
            <div className="spotlight_1" style={{ top: '-100px', right: '-100px' }} />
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