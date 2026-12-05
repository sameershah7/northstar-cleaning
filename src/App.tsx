import Navbar from './components/Navbar';
import './App.css';
import Hero from './components/Hero';
import Service from './components/services/Services';
import About from './components/about/About';
import WhyChooseUs from './components/about/WhyChooseUs';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';

function App() {
    return (
        <div className="app-shell">
            <Navbar />

            <main>
                <Hero />
                <Service />
                <About />
                <WhyChooseUs />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}

export default App;
