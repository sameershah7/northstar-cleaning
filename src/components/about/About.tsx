import "./about.css"

function About() {
    return (
        <section className="about-section" id="about">

            <div className="container about-container">
                <span className="about-subtitle">
                    ABOUT OUR COMPANY
                </span>

                <div className="about-grid">
                    <div className="about-content">
                        <h2>
                            A Cleaning Company That Cares About Your Space.

                        </h2>
                        <div className="about-description">
                            <p >
                                Northstar Cleaning Services is dedicated to helping homes and businesses maintain clean, comfortable, and welcoming environments.
                            </p>
                            <p>
                                Our approach focuses on attention to detail, reliable service, and making everyday spaces feel better.
                            </p>
                        </div>
                        <a href="#contact" className="about-primary-btn">
                            Get in Touch
                        </a>

                    </div>

                    <div className="about-image-wrapper">
                        <img
                            src="images/optimized/professional-cleaning-team.webp"
                            className="about-image"
                            alt="Professional cleaning team working together"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}
export default About
