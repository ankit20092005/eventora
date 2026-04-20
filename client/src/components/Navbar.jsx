import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaTicketAlt } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center py-4 gap-4">
                    
                    <Link 
                        to="/" 
                        className="text-white text-2xl font-extrabold flex items-center gap-2 tracking-wide hover:scale-105 transition-transform duration-300"
                    >
                        <FaTicketAlt className="text-white text-2xl" />
                        <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                            Eventora
                        </span>
                    </Link>

                    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm font-medium">
                        
                        <Link 
                            to="/" 
                            className="text-gray-300 hover:text-white transition duration-300 relative group"
                        >
                            Events
                            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all group-hover:w-full"></span>
                        </Link>

                        {user ? (
                            <>
                                <Link 
                                    to={user.role === 'admin' ? '/admin' : '/dashboard'} 
                                    className="text-gray-300 hover:text-white transition duration-300 relative group"
                                >
                                    Dashboard
                                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all group-hover:w-full"></span>
                                </Link>

                                <button 
                                    onClick={handleLogout} 
                                    className="bg-gray-800 hover:bg-white hover:text-black text-white px-5 py-2 rounded-xl transition duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link 
                                    to="/login" 
                                    className="text-gray-300 hover:text-white transition duration-300 relative group"
                                >
                                    Login
                                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all group-hover:w-full"></span>
                                </Link>

                                <Link 
                                    to="/register" 
                                    className="bg-white text-black hover:bg-gray-200 px-5 py-2 rounded-xl font-semibold transition duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;