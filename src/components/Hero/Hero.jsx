import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden">

            {/* Background Decor */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl -z-10 animate-blob"></div>
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl -z-10 animate-blob animation-delay-2000"></div>

            <div className="container-custom grid md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <div className="order-2 md:order-1 text-center md:text-left">

                    <motion.h4
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-4"
                    >
                        Hello, I'm
                    </motion.h4>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight"
                    >
                        Rayhan Uddin
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 mb-6"
                    >
                        Full Stack Developer
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-lg text-slate-600 dark:text-slate-400 max-w-lg mx-auto md:mx-0 mb-8"
                    >
                        Experienced PHP Laravel developer skilled in MySQL, Tailwind CSS, Vue.js, Nuxt.js, RESTful APIs, and more. Dedicated to building efficient, scalable, and user-friendly solutions.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-wrap gap-4 justify-center md:justify-start"
                    >
                        {/* Resume Button */}
                        <Link to="/resume" className="btn btn-primary">
                            View Resume
                        </Link>

                        <a href="#projects" className="btn btn-outline">
                            View Projects
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="flex gap-6 mt-8 justify-center md:justify-start"
                    >
                        <a href="https://github.com/Rayhan4649" target="_blank" rel="noopener noreferrer" className="text-2xl text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"><FaGithub /></a>
                        <a href="#" className="text-2xl text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"><FaLinkedin /></a>
                        <a href="#" className="text-2xl text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"><FaTwitter /></a>
                    </motion.div>
                </div>

                {/* Image / Blob */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="order-1 md:order-2 flex justify-center"
                >
                    <div className="relative w-64 h-64 md:w-96 md:h-96">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-purple-600 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] animate-blob opacity-70"></div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
