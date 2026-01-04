import React from 'react';

const Footer = () => {
    return (
        <footer className="py-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="container-custom text-center">
                <p className="text-slate-500 dark:text-slate-400">
                    © {new Date().getFullYear()} Rayhan uddin. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
