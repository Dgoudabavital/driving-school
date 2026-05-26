import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { path: '/about', label: 'About Us' },
        { path: '/services', label: 'Services' },
        { path: '/resources', label: 'Resources' },
        { path: '/blog', label: 'Blog' },
        { path: '/contact', label: 'Contact' },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <header className="py-8">
            <nav className="flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2">
                    <img
                        alt="Serenity Path logo"
                        className="h-8 w-8"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-9hDNrVy6oAiXCETIRGLneyHvi6sk4Io1O3MhcZZ_FjWBMKArkKMNUbeF7xjxXdBCsuH4OXwqtXM3yAZbI3aa90Fllxfeg-vmkKISIo7bMm54Yh2NpR8-Kiodv4UAGajp88KztBXheubq88XQ1PQogdTYkj1nahmIfKM75dqAwIgCtfvMotGTWsZp1Uonb7_yQ8NC6D-YK1EmR8Uj1GOjsoeuAJHF8FoEntjqfSf2PlPeSs48URU-Z96knweV6-rtqqZBRU51FzA"
                    />
                    <span className="font-bold text-xl">Serenity Path</span>
                </Link>

                {/* Navigation Links - Desktop */}
                <ul className="hidden md:flex items-center space-x-8 text-gray-600">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <Link
                                to={link.path}
                                className={`hover:text-gray-900 transition-colors ${isActive(link.path) ? 'text-gray-900 font-semibold' : ''}`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* CTA Button */}
                <div className="flex items-center gap-4">
                    <Link
                        to="/contact"
                        className="hidden sm:block text-gray-800 font-semibold px-6 py-3 rounded-full hover:bg-opacity-90 transition-all hover:scale-105 bg-brand-primary"
                    >
                        Free Wellness Check
                    </Link>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden flex items-center justify-center h-10 w-10 rounded-full text-gray-600 hover:bg-gray-100 transition-all"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-80 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                <nav className="flex flex-col items-center gap-4 py-6 bg-white rounded-2xl shadow-lg">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`text-gray-600 hover:text-gray-900 font-medium transition-colors ${isActive(link.path) ? 'text-gray-900 font-semibold' : ''}`}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        to="/contact"
                        className="text-gray-800 font-semibold px-6 py-3 rounded-full bg-brand-primary"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Free Wellness Check
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
