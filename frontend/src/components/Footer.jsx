import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark text-gray-300 pt-16 pb-8 border-t-4 border-primary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Company Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white mb-4">BuildRight</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Leading the way in construction excellence. We build dreams with precision, quality, and trust. Specializing in residential, commercial, and infrastructure projects.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="bg-slate-800 p-2 rounded hover:bg-primary hover:text-dark transition-colors"><Facebook size={18} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded hover:bg-primary hover:text-dark transition-colors"><Twitter size={18} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded hover:bg-primary hover:text-dark transition-colors"><Instagram size={18} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded hover:bg-primary hover:text-dark transition-colors"><Linkedin size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">Quick Links</h3>
                        <ul className="space-y-3">
                            {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                        className="hover:text-primary transition-colors flex items-center"
                                    >
                                        <span className="text-primary mr-2">›</span> {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">Our Services</h3>
                        <ul className="space-y-3">
                            {[
                                'Residential Construction',
                                'Commercial Buildings',
                                'Renovation & Remodeling',
                                'Infrastructure Development',
                                'Interior Design'
                            ].map((item) => (
                                <li key={item} className="flex items-center text-sm">
                                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                                <span className="ml-3 text-sm">123 Construction Ave, Industrial Zone, Big City, 560001</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                                <span className="ml-3 text-sm">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                                <span className="ml-3 text-sm">info@buildright.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-16 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} BuildRight Constructions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
