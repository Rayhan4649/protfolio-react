import React, { useState } from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'About', href: '/#hero' },
        { name: 'Skills', href: '/#skills' },
        { name: 'Projects', href: '/#projects' },
        { name: 'Contact', href: '/#contact' },
        { name: 'Resume', href: '/resume' },
    ];

    const sidebarVariants = {
        closed: { x: '100%', transition: { type: 'tween', duration: 0.3 } },
        open: { x: 0, transition: { type: 'tween', duration: 0.3 } },
    };

    return (
        <nav className="fixed w-full top-0 left-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="container-custom flex justify-between items-center h-20">

                {/* Logo */}
                <a href="#" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    Portfolio<span className="text-slate-800 dark:text-white">.</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <ThemeToggle />
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <ThemeToggle />
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-2xl text-slate-800 dark:text-white focus:outline-none"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Sidebar */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="fixed top-20 right-0 w-3/4 h-[calc(100vh-80px)] bg-white dark:bg-slate-800 shadow-xl border-l border-slate-200 dark:border-slate-700 md:hidden"
                            initial="closed"
                            animate="open"
                            exit="closed"
                            variants={sidebarVariants}
                        >
                            <div className="flex flex-col items-center justify-center h-full gap-8">
                                {links.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-xl font-semibold text-slate-800 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
