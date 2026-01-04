import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const NotFound = () => {
    return (
        <section className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white p-6 transition-colors duration-300">
            <div className="text-center max-w-lg mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600 mb-4">
                        404
                    </h1>
                    <h2 className="text-3xl font-bold mb-6 text-slate-800 dark:text-white">Page Not Found</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
                        Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
                    </p>

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-medium transition-all mb-12 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50"
                    >
                        <FaHome /> Back to Home
                    </Link>

                    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                        <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-4">
                            Need Assistance?
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
                                <FaEnvelope className="text-primary-600" />
                                <a href="mailto:rayhanctp@gmail.com" className="hover:text-primary-600 transition-colors">rayhanctp@gmail.com</a>
                            </div>
                            <div className="flex items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
                                <FaMapMarkerAlt className="text-primary-600" />
                                <span>Panthapath, Dhaka, Bangladesh</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default NotFound;
