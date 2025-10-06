import React, { useState, useEffect, useCallback } from 'react';
import logo from '../assets/img/w11.png'
import { Link, NavLink, useNavigate } from "react-router-dom";

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Effect for scroll detection
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (
        <header className="bg-indigo-500 text-white p-4 shadow sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">

                {/* Left: App Name */}
                <div className="text-2xl font-bold">
                    {/* We.V */}
                    <a href="/">
                        <img src={logo} alt="" width={100} height={100} className='rounded-2xl' />
                    </a>
                </div>

                {/* Center: Navigation Links */}
                <nav className="hidden md:flex bg-white/10 backdrop-blur-md rounded-full py-1 px-3">
                    <ul className="flex items-center space-x-1">
                        <li><a href="/" className="font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-300 hover:bg-white/20">Home</a></li>
                        <li><a href="/about" className="font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-300 hover:bg-white/20">About</a></li>
                        <li><a href="#videos" className="font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-300 hover:bg-white/20">Videos</a></li>
                        {/* <li>
                            <NavLink
                                className="font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-300 hover:bg-white/20"
                                aria-current="page"
                                to="/detailedpage"

                            >
                                Detaild
                            </NavLink>
                        </li> */}
                        <li><a href="/contact" className="font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-300 hover:bg-white/20">Contact</a></li>

                    </ul>
                </nav>

                {/* Right Side: Sign In & Mobile Menu Button */}
                <div className="flex items-center space-x-4">
                    <a href="#" className="hidden sm:inline-block bg-white text-slate-900 font-bold px-5 py-2 rounded-full hover:bg-slate-200 transition-colors duration-300 transform hover:scale-105 text-sm">
                        Sign In
                    </a>
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-md hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white" aria-label="Open menu">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                        </svg>
                    </button>
                </div>

            </div>
            {isMenuOpen && (
                <nav className="md:hidden mt-4 bg-slate-800/80 backdrop-blur-md rounded-lg p-4 container mx-auto">
                    <ul className="flex flex-col space-y-2">
                        <li><a href="#" onClick={() => setIsMenuOpen(false)} className="block font-semibold px-4 py-3 rounded-md transition-colors duration-300 hover:bg-white/20">Home</a></li>
                        <li><a href="#" onClick={() => setIsMenuOpen(false)} className="block font-semibold px-4 py-3 rounded-md transition-colors duration-300 hover:bg-white/20">About</a></li>
                        <li><a href="" onClick={() => setIsMenuOpen(false)} className="block font-semibold px-4 py-3 rounded-md transition-colors duration-300 hover:bg-white/20">Videos</a></li>
                        <li>
                            <a href="#" className="block sm:hidden mt-2 bg-white text-slate-900 font-bold px-4 py-3 rounded-md text-center hover:bg-slate-200 transition-colors duration-300">
                                Sign In
                            </a>
                        </li>
                    </ul>
                </nav>
            )}
        </header>

    );
}

export default Header;
