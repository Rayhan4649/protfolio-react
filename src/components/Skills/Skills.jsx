import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaVuejs, FaLaravel, FaLaptopCode, FaCode, FaRocket } from 'react-icons/fa';
import { SiMongodb, SiTailwindcss, SiTypescript, SiExpress, SiNuxtdotjs, SiDocker, SiMysql } from 'react-icons/si';

const skillsData = [
    {
        category: "Frontend",
        skills: [
            { name: "Vue.js", icon: FaVuejs, color: "text-emerald-500" },
            { name: "Nuxt.js", icon: SiNuxtdotjs, color: "text-green-500" },
            { name: "Alpine.js", icon: FaCode, color: "text-blue-400" },
            { name: "jQuery", icon: FaJs, color: "text-blue-600" },
            { name: "Tailwind", icon: SiTailwindcss, color: "text-cyan-400" },
            { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
            { name: "React", icon: FaReact, color: "text-blue-400" },
            { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
        ]
    },
    {
        category: "Backend",
        skills: [
            { name: "Laravel", icon: FaLaravel, color: "text-red-600" },
            { name: "MySQL", icon: SiMysql, color: "text-blue-600" },
            { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
            { name: "Express", icon: SiExpress, color: "text-slate-900 dark:text-white" },
            { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
        ]
    },
    {
        category: "Tools",
        skills: [
            { name: "Git", icon: FaGitAlt, color: "text-red-500" },
            { name: "VS Code", icon: FaLaptopCode, color: "text-blue-500" },
            { name: "Cursor", icon: FaCode, color: "text-slate-800 dark:text-white" },
            { name: "Antigravity", icon: FaRocket, color: "text-purple-500" },
        ]
    }
];

const Skills = () => {
    console.log("Rendering Skills Component", skillsData);
    return (
        <section id="skills" className="section bg-white dark:bg-slate-800 transition-colors duration-300">
            <div className="container-custom">
                <h2 className="section-title">Skills & Technologies</h2>

                <div className="flex flex-col gap-12">
                    {skillsData.map((category, idx) => (
                        <div key={idx}>
                            <h3 className="text-2xl font-semibold text-center mb-8 text-slate-700 dark:text-slate-300">{category.category}</h3>
                            <motion.div
                                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={{
                                    visible: { transition: { staggerChildren: 0.1 } }
                                }}
                            >
                                {category.skills.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-700 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 dark:border-slate-600"
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            visible: { opacity: 1, y: 0 }
                                        }}
                                        whileHover={{ y: -5 }}
                                    >
                                        <div className={`text-4xl mb-4 ${skill.color}`}>
                                            <skill.icon />
                                        </div>
                                        <p className="font-medium text-slate-700 dark:text-slate-200">{skill.name}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
