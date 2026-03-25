
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import CardStyles from './components/CardStyles';
import AddOns from './components/AddOns';
import HowItWorks from './components/HowItWorks';
import Occasions from './components/Occasions';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';
import './index.css';

function App() {
    return (
        <div className="app-container">
            <FloatingElements />
            <Hero />
            <About />
            <Features />
            <CardStyles />
            <AddOns />
            <HowItWorks />
            <Occasions />
            <Pricing />
            <Testimonials />
            <Footer />
        </div>
    );
}

export default App;
