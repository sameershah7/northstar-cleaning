function Hero() {
    return (
        <section className="hero-section" id="home">
            <div className="container hero-container">

                <div className="hero-content">

                    <span className="hero-label">
                        PROFESSIONAL CLEANING SERVICES
                    </span>

                    <h1>
                        A Cleaner Space.
                        <span> A Better Life.</span>
                    </h1>

                    <p className="hero-description">
                        Enjoy a spotless home or workspace without
                        the stress. Our professional cleaning team
                        makes your space shine.
                    </p>

                    <div className="hero-actions">
                        <a href="#contact" className="hero-primary-btn">
                            Book a Cleaning
                        </a>

                        <a href="#services" className="hero-secondary-btn">
                            Explore Services
                        </a>
                    </div>

                    <p className="hero-trust">
                        Reliable service. Careful cleaning. Fresh spaces.
                    </p>

                </div>

                <div className="hero-image-wrapper">
                    <img
                        src="images/optimized/cleaning-team.webp"
                        alt="Professional cleaners working in a modern living room"
                        className="hero-propertyimage"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                    />
                </div>

            </div>
        </section>
    );
}

export default Hero;
