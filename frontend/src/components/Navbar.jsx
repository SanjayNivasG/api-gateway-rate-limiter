import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Command, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/login');
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-slate-900/50 backdrop-blur-md"
        >
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <Command className="w-8 h-8 text-violet-500" />
                    <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">NexAPI</span>
                </Link>
                <div className="flex items-center space-x-3 md:order-2 rtl:space-x-reverse">

                    {isLoggedIn ? (
                        <>
                            <Link to="/dashboard" className="text-slate-300 hover:text-white mr-4 flex items-center gap-2">
                                <LayoutDashboard size={20} /> Dashboard
                            </Link>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleLogout}
                                className="text-white bg-slate-700 hover:bg-slate-600 font-medium rounded-lg text-sm px-4 py-2 flex items-center gap-2"
                            >
                                <LogOut size={16} /> Logout
                            </motion.button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-slate-300 hover:text-white mr-4 font-medium">Log in</Link>
                            <Link to="/register">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="text-white bg-violet-600 hover:bg-violet-700 font-medium rounded-lg text-sm px-4 py-2"
                                >
                                    Get Started
                                </motion.button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
