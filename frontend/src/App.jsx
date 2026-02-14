import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Enquiry from './pages/Enquiry';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProjectDetails from './pages/ProjectDetails';

// Scroll to top on route change
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useLayoutEffect(() => {
        window.scrollTo(0, 0);

        // SEO: dynamic titles
        let title = 'BuildRight Constructions';
        switch (pathname) {
            case '/': title = 'Home - BuildRight Constructions'; break;
            case '/about': title = 'About Us - BuildRight Constructions'; break;
            case '/services': title = 'Our Services - BuildRight Constructions'; break;
            case '/projects': title = 'Our Projects - BuildRight Constructions'; break;
            case '/enquiry': title = 'Get a Quote - BuildRight Constructions'; break;
            case '/contact': title = 'Contact Us - BuildRight Constructions'; break;
            case '/login': title = 'Admin Login - BuildRight Constructions'; break;
            case '/dashboard': title = 'Admin Dashboard - BuildRight Constructions'; break;
            default: title = 'BuildRight Constructions';
        }
        document.title = title;

    }, [pathname]);
    return null;
};

function App() {
    return (
        <Router>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen font-sans text-slate-900">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/projects/:id" element={<ProjectDetails />} />
                        <Route path="/enquiry" element={<Enquiry />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
