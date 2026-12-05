function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar-container">

                <a href="#home" className="navbar-brand">
                    <span className="brand-icon">N</span>

                    <span className="brand-name">
                        Northstar
                        <small>Cleaning Services</small>
                    </span>
                </a>

                <nav className="navbar-links" aria-label="Main navigation">
                    <a href="#home">Home</a>
                    <a href="#services">Services</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                </nav>

                <a href="#contact" className="navbar-cta">
                    Get a Quote
                </a>

            </div>
        </header>
    );
}

export default Navbar;
