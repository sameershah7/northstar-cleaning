import "./footer.css"
function Footer() {
    return (
        <footer className="footer" id="footer">
            <div className="container footer-container">

                <section className="footer-brand">
                    <h2>Northstar</h2>
                    <p>Professional cleaning for comfortable spaces.</p>
                </section>

                <nav className="footer-links" aria-label="Quick Links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>

                <nav className="footer-services" aria-label="Services">
                    <h3>Services</h3>
                    <ul>
                        <li><a href="#services">Residential Cleaning</a></li>
                        <li><a href="#services">Commercial Cleaning</a></li>
                        <li><a href="#services">Deep Cleaning</a></li>
                    </ul>
                </nav>

                <section className="footer-contact">
                    <h3>Contact</h3>
                    <address>
                        <p>Demo address: 123 Example Street</p>
                        <p>
                            <a href="mailto:hello@example.com">
                                hello@example.com
                            </a>
                        </p>
                        <p>
                            <a href="tel:+1234567890">
                                +1 (234) 567-890
                            </a>
                        </p>
                    </address>
                </section>

            </div>

            <div className="footer-bottom">
                <p>© 2026 Northstar Cleaning Services. All rights reserved.</p>
            </div>

        </footer>
    )
}

export default Footer
