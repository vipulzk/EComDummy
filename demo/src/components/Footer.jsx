const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    <div className="footer-column">
                        <div className="footer-brand">
                            <div className="footer-logo">⚡</div>
                            <span className="footer-brand-name">ElectroMart</span>
                        </div>
                        <p className="footer-desc">
                            Your one-stop destination for premium electronics. We bring you the
                            latest gadgets and devices at unbeatable prices with exceptional
                            customer service.
                        </p>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-title">Shop</h4>
                        <ul className="footer-links">
                            <li><a href="#">Smartphones</a></li>
                            <li><a href="#">Laptops</a></li>
                            <li><a href="#">Tablets</a></li>
                            <li><a href="#">Headphones</a></li>
                            <li><a href="#">Gaming</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-title">Customer Service</h4>
                        <ul className="footer-links">
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Shipping Info</a></li>
                            <li><a href="#">Returns & Exchanges</a></li>
                            <li><a href="#">FAQs</a></li>
                            <li><a href="#">Track Order</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-title">Company</h4>
                        <ul className="footer-links">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2024 ElectroMart. All rights reserved. Built with ❤️ for demo purposes.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
