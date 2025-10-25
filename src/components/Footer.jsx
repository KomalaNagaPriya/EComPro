import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faFacebook,
    faTwitter,
    faInstagram,
    faLinkedin
} from '@fortawesome/free-brands-svg-icons'
import {
    faEnvelope,
    faPhone,
    faLocationDot
} from '@fortawesome/free-solid-svg-icons'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="footer-content">
                {/* Company Info */}
                <div className="footer-section">
                    <h3 className="footer-title">EComPro</h3>
                    <p className="footer-description">
                        Your trusted destination for quality products at great prices.
                        Shop with confidence and enjoy a seamless shopping experience.
                    </p>
                    <div className="footer-social">
                        <a href="https://facebook.com" className="footer-social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faFacebook} />
                        </a>
                        <a href="https://twitter.com" className="footer-social-link" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faTwitter} />
                        </a>
                        <a href="https://instagram.com" className="footer-social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>
                        <a href="https://linkedin.com" className="footer-social-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faLinkedin} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="footer-section">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links">
                        <li><Link to="/" className="footer-link">Home</Link></li>
                        <li><Link to="/cart" className="footer-link">Shopping Cart</Link></li>
                        <li><Link to="/wishlist" className="footer-link">Wishlist</Link></li>
                        <li><Link to="/orders" className="footer-link">My Orders</Link></li>
                    </ul>
                </div>

                {/* Customer Service */}
                <div className="footer-section">
                    <h4 className="footer-heading">Customer Service</h4>
                    <ul className="footer-links">
                        <li><a href="#" className="footer-link">Help Center</a></li>
                        <li><a href="#" className="footer-link">Track Order</a></li>
                        <li><a href="#" className="footer-link">Returns</a></li>
                        <li><a href="#" className="footer-link">Shipping Info</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="footer-section">
                    <h4 className="footer-heading">Contact Us</h4>
                    <ul className="footer-contact">
                        <li className="footer-contact-item">
                            <FontAwesomeIcon icon={faEnvelope} className="footer-icon" />
                            <span>support@ecompro.com</span>
                        </li>
                        <li className="footer-contact-item">
                            <FontAwesomeIcon icon={faPhone} className="footer-icon" />
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="footer-contact-item">
                            <FontAwesomeIcon icon={faLocationDot} className="footer-icon" />
                            <span>Guntur</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <p className="footer-copyright">
                    © {currentYear} EComPro. All rights reserved.
                </p>
                <div className="footer-bottom-links">
                    <a href="#" className="footer-bottom-link">Privacy Policy</a>
                    <span className="footer-divider">|</span>
                    <a href="#" className="footer-bottom-link">Terms of Service</a>
                    <span className="footer-divider">|</span>
                    <a href="#" className="footer-bottom-link">Cookie Policy</a>
                </div>
            </div>
        </footer>
    )
}

