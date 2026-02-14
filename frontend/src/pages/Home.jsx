import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, HardHat, Ruler, Truck } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';

const Home = () => {
    const services = [
        {
            icon: <HardHat size={40} className="text-primary mb-4" />,
            title: 'General Construction',
            desc: 'Expert construction services for residential and commercial projects.'
        },
        {
            icon: <Ruler size={40} className="text-primary mb-4" />,
            title: 'Project Planning',
            desc: 'Detailed planning and architectural designs ensuring structural integrity.'
        },
        {
            icon: <Truck size={40} className="text-primary mb-4" />,
            title: 'Infrastructure',
            desc: 'Large scale infrastructure development with modern engineering.'
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[80vh] bg-slate-900 flex items-center">
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <div
                    className="absolute inset-0 bg-cover bg-center z-0 opacity-50"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop")' }}
                ></div>

                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                            BUILDING THE <br />
                            <span className="text-primary">FUTURE TODAY</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl">
                            Professional construction and real-estate development services.
                            We deliver quality, safety, and innovation in every project.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/projects" className="bg-primary text-dark font-bold px-8 py-4 rounded hover:bg-yellow-400 transition-colors text-center">
                                VIEW PROJECTS
                            </Link>
                            <Link to="/contact" className="border-2 border-white text-white font-bold px-8 py-4 rounded hover:bg-white hover:text-dark transition-colors text-center">
                                CONTACT US
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* About Summary */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h4 className="text-primary font-bold uppercase tracking-wider mb-2">Who We Are</h4>
                            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Building Dreams with Precision & Passion</h2>
                            <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                                BuildRight Constructions is a premier construction company dedicated to delivering top-tier residential and commercial projects. With years of experience, we combine engineering excellence with architectural beauty.
                            </p>
                            <ul className="space-y-3 mb-8">
                                {['Certified Professional Team', 'Quality Materials Used', 'On-Time Project Delivery', 'Sustainable Construction'].map((item, i) => (
                                    <li key={i} className="flex items-center text-slate-700 font-medium">
                                        <CheckCircle className="text-primary mr-3" size={20} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/about" className="text-primary font-bold flex items-center hover:underline">
                                LEARN MORE ABOUT US <ArrowRight size={20} className="ml-2" />
                            </Link>
                        </div>
                        <div className="bg-slate-200 h-96 rounded-lg relative overflow-hidden shadow-2xl">
                            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2531&auto=format&fit=crop" alt="Construction Worker" className="w-full h-full object-cover" />
                            <div className="absolute -bottom-6 -left-6 bg-primary p-8 hidden md:block">
                                <p className="text-4xl font-extrabold text-dark">25+</p>
                                <p className="text-sm font-bold text-dark uppercase">Years Experience</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Highlights */}
            <section className="py-20 bg-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h4 className="text-primary font-bold uppercase tracking-wider mb-2">Our Services</h4>
                        <h2 className="text-4xl font-extrabold text-slate-900">What We Offer</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -10 }}
                                className="bg-white p-8 border-b-4 border-transparent hover:border-primary shadow-lg transition-all"
                            >
                                {service.icon}
                                <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                                <p className="text-slate-600 mb-4">{service.desc}</p>
                                <Link to="/services" className="text-sm font-bold text-primary uppercase tracking-wide">Read More</Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-dark text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Ready to Start Your Dream Project?</h2>
                    <p className="text-gray-400 text-lg mb-8">
                        Contact us today for a free consultation and quote. Let's build something great together.
                    </p>
                    <Link to="/enquiry" className="bg-primary text-dark font-bold px-8 py-4 rounded hover:bg-yellow-400 transition-colors inline-block">
                        GET A QUOTE
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
