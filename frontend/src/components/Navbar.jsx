import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hammer } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { title: 'Home', path: '/' },
        { title: 'About', path: '/about' },
        { title: 'Services', path: '/services' },
        { title: 'Projects', path: '/projects' },
        { title: 'Contact', path: '/contact' },
        { title: 'Enquire', path: '/enquiry', isButton: true },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-dark text-white border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <div className="bg-primary p-2 rounded-lg">
                                <Hammer className="h-6 w-6 text-dark" />
                            </div>
                            <span className="font-bold text-2xl tracking-tight text-white">
                                BuildRight
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.title}
                                to={link.path}
                                className={`${link.isButton
                                        ? 'bg-primary text-dark hover:bg-yellow-400 px-5 py-2.5 rounded-md font-bold transition-all shadow-lg shadow-yellow-500/20'
                                        : isActive(link.path)
                                            ? 'text-primary font-medium'
                                            : 'text-gray-300 hover:text-white transition-colors'
                                    } text-sm uppercase tracking-wider`}
                            >
                                {link.title}
                            </Link>
                        ))}
                        <Link to="/login" className="text-gray-500 hover:text-primary text-xs ml-4">
                            Admin
                        </Link>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-300 hover:text-white p-2"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-slate-900 border-b border-gray-800 absolute w-full">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.title}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`${link.isButton
                                        ? 'bg-primary text-dark block text-center mt-4'
                                        : isActive(link.path)
                                            ? 'text-primary bg-slate-800'
                                            : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                                    } block px-3 py-4 rounded-md text-base font-medium uppercase tracking-wider`}
                            >
                                {link.title}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
