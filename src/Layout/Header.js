import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <header className="bg-sky-400 text-white p-4 shadow">
            <div className="container mx-auto flex justify-between items-center">

                {/* Left: App Name */}
                <div className="text-2xl font-bold">
                    My App
                </div>

                {/* Center: Navigation Links */}
                <nav className="space-x-4">
                    <Link to="/" className="hover:text-sky-200 text-white">
                        Home
                    </Link>
                    <Link to="/about" className="hover:text-sky-200  text-white">
                        About
                    </Link>
                </nav>

                {/* Right: Sign In Button */}
                <div>
                    <Link to="/signin">
                        <button className="bg-white text-slate-950 px-4 py-1 rounded hover:text-sky-600 transition">
                            Sign In
                        </button>
                    </Link>
                </div>

            </div>
        </header>
    );
}

export default Header;
