import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <img src="/wedmaharaja_logo.png" alt="WedMaharaja Logo" className="brand-logo-img" />
                        <p className="brand-tagline">“Where Weddings Live Forever.”</p>
                    </div>

                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Platform</h4>
                            <ul>
                                <li><a href="#">About</a></li>
                                <li><a href="#">Features</a></li>
                                <li><a href="#">Pricing</a></li>
                            </ul>
                        </div>
                        <div className="link-group">
                            <h4>Company</h4>
                            <ul>
                                <li><a href="#">Contact</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms of Service</a></li>
                            </ul>
                        </div>
                        <div className="link-group">
                            <h4>Connect</h4>
                            <ul>
                                <li><a href="#">Instagram</a></li>
                                <li><a href="#">Pinterest</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; Copyright WedMaharaja 2026. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
