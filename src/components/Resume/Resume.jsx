import React, { useState } from 'react';
import {
    FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt,
    FaPhone, FaDownload, FaArrowLeft, FaGlobe,
    FaCode, FaTools, FaGraduationCap, FaCertificate, FaUser,
    FaCalendarAlt, FaBriefcase, FaListUl, FaServer, FaLaptopCode
} from 'react-icons/fa';

const Resume = () => {
    const [activeTab, setActiveTab] = useState('cv');

    // Print Style Injection
    const printStyles = `
        @media print {
            @page { 
                margin: 10mm; 
                size: portrait;
            }
            body { 
                background: white !important; 
                color: black !important;
            }
            .no-print-break {
                break-inside: avoid;
                page-break-inside: avoid;
            }
            .print-text-black {
                color: #000000 !important;
            }
            .print-border-black {
                border-color: #000000 !important;
            }
            .print-bg-none {
                background: none !important;
            }
        }
    `;

    const person = {
        name: "Rayhan Uddin",
        title: "Full Stack Web Developer",
        experience_total: "4.2 Yrs",
        phone: "01782824649",
        email: "rayhanuddin226@gmail.com",
        github: "https://github.com/Rayhan4649",
        address: "192, Hana Cottage, Kathal Bagan Bazar, Kalabagan, Dhaka",
        objective: "Results-driven Full Stack Web Developer with 3+ years of experience building scalable web applications. Strong expertise in PHP Laravel, MySQL, and modern frontend frameworks such as Vue.js and Nuxt.js. Experienced in building ecommerce platforms, SaaS products, and ERP systems (POS, Diagnosis, Accounting). Skilled in REST APIs, third-party integrations (Payment Gateways, SMS, Courier), with a strong focus on clean code, security, performance, scalable architecture, and delivering user-centric experiences that solve real-world business challenges.",
        skills_categorized: [
            {
                category: "Frontend",
                items: ["Vue.js", "Nuxt.js", "Laravel Blade", "Tailwind CSS", "Vite", "Responsive UI Design"]
            },
            {
                category: "Backend",
                items: ["Laravel", "MySQL", "RESTful APIs", "Laravel Sanctum", "Eloquent ORM"]
            },
            {
                category: "Tools & Platforms",
                items: ["VS Code", "cPanel", "Git & GitHub", "Composer", "npm", "Postman", "cursor"]
            }
        ],
        work_history: [
            {
                role: "Full Stack Web Developer",
                company: "Creative Tech Park",
                period: "25 January, 2025 - Continuing",
                location: "Dhaka",
                points: [
                    "Developing <b>enterprise-level web applications</b> using a modern stack (<b>Vue , Nuxt, Laravel </b>).",
                    "Architecting <b>high-performance RESTful APIs</b> for mobile and web client consumption.",
                    "Implementing <b>complex e-commerce features</b>: dynamic multi-level category systems, user wallets, and real-time notifications.",
                    "Integrating <b>secure payment gateways</b> (SSLCommerz) and automated shipping modules (Steadfast).",
                    "Optimizing <b>database queries</b> and backend logic to handle high-traffic transactional data."
                ]
            },
            {
                role: "Software Engineer",
                company: "Numeric Software",
                period: "01 January, 2023 - 25 January, 2025",
                location: "Sirajganj",
                points: [
                    "Completed end-to-end development of custom <b>POS, Diagnostic, and Pharmacy Management</b> software.",
                    "Built dynamic, asynchronous interfaces using <b>AJAX and jQuery</b> to improve user experience.",
                    "Developed sophisticated reporting tools (<b>Profit/Loss, Stock, Sales, Ledgers</b>) for retail clients.",
                    "Designed robust <b>database architectures</b> for production and inventory management systems.",
                    "Successfully deployed and maintained over <b>10+ professional web platforms</b>."
                ]
            },
            {
                role: "IT Expert",
                company: "Income Taxes Office",
                period: "01 January, 2022 - 31 December, 2022",
                location: "Dhaka",
                points: [
                    "Performed official data entry of tax-related records into internal database systems.",
                    "Prepared and maintained periodic reports for departmental and administrative use.",
                    "Handled routine official documentation and assisted in day-to-day office operations."
                ]
            }
        ],
        projects: [
            {
                title: "Takarhisab (SaaS ERP Solution)",
                url: "https://takarhisab.com/",
                role: "Full Stack Developer",
                tech: ["Laravel", "Nuxt.js", "REST API", "MySQL", "Tailwind"],
                points: [
                    "<b>Multi-tenant SaaS architecture</b> supporting thousands of businesses.",
                    "Comprehensive modules: Inventory, POS, and Accounts.",
                    "Subscription-based access control with secure user roles and permissions.",
                    "Automated billing and professional invoice generation for business owners.",
                    "Real-time analytics dashboard for monitoring profit and loss trends."
                ]
            },
            {
                title: "Tap To Grab (Multi-vendor Marketplace)",
                url: "https://taptograb.com",
                role: "Lead Full Stack Developer",
                tech: ["Laravel", "Vue.js", "MySQL", "Tailwind", "Courier APIs"],
                points: [
                    "Developed a <b>high-traffic marketplace</b> allowing multiple vendors to manage shops.",
                    "Integrated <b> Steadfast courier APIs</b> for automated shipping labels.",
                    "Secure payment processing via <b>SSLCommerz</b> and local wallet systems.",
                    "Vendor-specific dashboards for product management, sales tracking, and withdrawals."
                ]
            },
            {
                title: "Pixels Ultra (Stationery Ecommerce)",
                url: "https://pixelsultra.com",
                role: "Full Stack Developer",
                tech: ["Laravel", "Vue.js", "REST API", "Tailwind CSS"],
                points: [
                    "Visually rich art supply store focusing on customer engagement and high-quality imagery.",
                    "Advanced <b>product filtering system</b> based on categories, brands, and price ranges.",
                    "Streamlined <b>one-page checkout flow</b> to reduce cart abandonment rates."
                ]
            },
            {
                title: "Edison-JBL (Audio Equipment)",
                url: "https://edison-jbl.com",
                role: "Full Stack Developer",
                tech: ["Laravel", "Vue.js", "PHP", "Tailwind CSS"],
                points: [
                    "Professional audio gear marketplace with detailed technical specifications.",
                    "Real-time stock availability check across various outlet locations.",
                    "Highly responsive design ensuring all product assets display perfectly on mobile."
                ]
            },
            {
                title: "Lanex Technologies (Corporate Portal)",
                url: "https://lanextechnologies.com",
                role: "Full Stack Developer",
                tech: ["Laravel", "Blade", "Vue.js", "MySQL"],
                points: [
                    "Corporate identity showcase featuring a dynamic software solution portfolio.",
                    "Custom CMS for managing portfolio items, client testimonials, and service listings.",
                    "Lead generation forms with <b>automated email notifications</b> and CRM logging.",
                    "SEO-ready blog module for publishing industry news and company updates."
                ]
            },
            {
                title: "Auto's BD (Automotive Marketplace)",
                url: "https://autosbd.com",
                role: "Lead Full Stack Developer",
                tech: ["Laravel", "Alpine.js", "Tailwind CSS", "MySQL"],
                points: [
                    "Vehicle and auto parts listing platform for local buyers and sellers.",
                    "Highly optimized for local SEO using custom metadata.",
                    "Dynamic search filters for make, model, year, and vehicle condition.",
                    "Speed-optimized frontend built with <b>Alpine.js</b> for lightweight interactivity."
                ]
            },
            {
                title: "Enterprise POS & Management Suite",
                url: "#",
                role: "Backend Developer",
                tech: ["PHP (OOP)", "Laravel", "jQuery", "AJAX", "MySQL"],
                points: [
                    "Standalone retail management suite used by clinics, pharmacies, and shops.",
                    "Advanced <b>ledger management</b> and daily sales reporting for business owners.",
                    "Stock alerts and automated low-inventory notifications.",
                    "Developed asynchronous interfaces using <b>jQuery and AJAX</b> for rapid data entry."
                ]
            }
        ],
        academic: [
            { title: "B.Sc. in Computer Science Engineering (BSc in CSE)", inst: "City University", res: "3.4 out of 4", year: "2021", detail: "Nov 2017 - Nov 2021" },
            { title: "Higher Secondary Certificate (HSC)", inst: "Moulana Bhasani College", res: "4.08 out of 5", year: "2017", detail: "Science Group | 2015 - 2016" }
        ],
        training: [
            { title: "Software Engineer Professional Training", inst: "Numeric Software", topic: "Laravel CRUD & POS Software Customization", year: "2023", dur: "4 Months" },
            { title: "Basics of Cyber Security", inst: "Udemy", year: "2020", dur: "9 Months" }
        ],
        personal: [
            { label: "Father's Name", value: "Shamsul Alam" },
            { label: "Mother's Name", value: "Rehana Begum" },
            { label: "Date of Birth", value: "10 July, 1999" },
            { label: "Nationality", value: "Bangladeshi" },
            { label: "Religion", value: "Islam" },
            { label: "Blood Group", value: "A (+)" },
            { label: "Marital Status", value: "Unmarried" }
        ],
        permanent: "Vill: Chondrokona, P.O: Sirajganj Sadar, Dist: Sirajganj",
        // reference: {
        //     name: "Ali Haider Emon",
        //     org: "Prime Tech Solutions Ltd",
        //     pos: "Software Engineer",
        //     phone: "01813180300",
        //     rel: "Academic Reference"
        // }
        reference: {
            name: "Din Mohammad Obaydul",
            phone: "01632927471",
            rel: "Uncle"
        }
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pt-24 pb-12 transition-colors duration-300 print:pt-0">
            <div className="container-custom max-w-5xl mx-auto">

                {/* Actions & Tab Switcher */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6 print:hidden">
                    <a href="/" className="text-primary-600 dark:text-primary-400 font-medium hover:underline flex items-center gap-2 group">
                        <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                    </a>

                    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 flex shadow-lg">
                        <button onClick={() => setActiveTab('resume')} className={`px-8 py-2.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'resume' ? 'bg-primary-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'}`}>
                            <FaBriefcase /> Resume
                        </button>
                        <button onClick={() => setActiveTab('cv')} className={`px-8 py-2.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'cv' ? 'bg-primary-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'}`}>
                            <FaListUl /> Detailed CV
                        </button>
                    </div>

                    <button onClick={() => window.print()} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white px-6 py-2 rounded-lg font-medium transition-colors">
                        Print
                    </button>
                </div>

                {/* Main Paper */}
                <style>{printStyles}</style>
                <div className="bg-white dark:bg-slate-800 shadow-2xl rounded-3xl overflow-hidden print:shadow-none print:rounded-none print:bg-white">

                    {activeTab === 'resume' ? (
                        /* --- CONCISE RESUME TAB --- */
                        <div className="flex flex-col md:flex-row min-h-[900px]">
                            <aside className="w-full md:w-1/3 bg-slate-900 text-white p-10 flex flex-col gap-10">
                                <div>
                                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6 font-black">Contact</h2>
                                    <div className="space-y-4 text-sm text-slate-300">
                                        <div className="flex gap-3 items-center"><FaPhone className="text-primary-400 shrink-0" /> {person.phone}</div>
                                        <div className="flex gap-3 items-center truncate text-xs"><FaEnvelope className="text-primary-400 shrink-0" /> {person.email}</div>
                                        <div className="flex gap-3 items-center"><FaGithub className="text-primary-400 shrink-0" /> GitHub/Rayhan4649</div>
                                        <div className="flex gap-3 items-start"><FaMapMarkerAlt className="text-primary-400 mt-1 shrink-0" /> Dhaka, BD</div>
                                    </div>
                                </div>
                                <div>
                                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6 font-black">Skills</h2>
                                    <div className="space-y-6">
                                        {person.skills_categorized.map((cat, i) => (
                                            <div key={i}>
                                                <h4 className="text-[10px] font-black uppercase text-primary-400 mb-2">{cat.category}</h4>
                                                <div className="flex flex-wrap gap-1">
                                                    {cat.items.slice(0, 6).map(s => <span key={s} className="px-2 py-0.5 bg-slate-800 rounded text-[10px] text-slate-400 border border-slate-700">{s}</span>)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-auto pt-6 border-t border-slate-800 text-xs text-slate-500 font-black uppercase tracking-widest">
                                    {person.experience_total} Experience
                                </div>
                            </aside>

                            <main className="flex-1 p-10 md:p-14 space-y-12">
                                <div>
                                    <h1 className="text-5xl font-black text-slate-900 dark:text-white uppercase mb-2 leading-tight">{person.name}</h1>
                                    <p className="text-2xl text-primary-600 font-bold uppercase tracking-widest">{person.title}</p>
                                </div>
                                <section>
                                    <h3 className="text-xs font-black uppercase text-slate-400 mb-4 tracking-[0.3em]">Executive Summary</h3>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">{person.objective.substring(0, 220)}...</p>
                                </section>
                                <section>
                                    <h3 className="text-xs font-black uppercase text-slate-400 mb-8 tracking-[0.3em]">Core Experience</h3>
                                    <div className="space-y-10">
                                        {person.work_history.slice(0, 2).map((job, i) => (
                                            <div key={i}>
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h4 className="text-xl font-bold dark:text-white uppercase tracking-tighter">{job.role}</h4>
                                                    <span className="text-xs font-black text-primary-600 uppercase italic">{job.period}</span>
                                                </div>
                                                <p className="text-xs font-black text-slate-400 mb-4 uppercase tracking-wider">{job.company}</p>
                                                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2">
                                                    {job.points.slice(0, 3).map((p, j) => <li key={j} className="flex gap-2"><span>○</span> {p}</li>)}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </main>
                        </div>
                    ) : (
                        /* --- FULL SERIAL CV TAB --- */
                        <div className="p-12 md:p-16 space-y-10 animate-in fade-in duration-500 max-w-4xl mx-auto border border-slate-200 print:border-0 print:pt-0 print:px-0 print:pb-0 print:max-w-none">

                            {/* --- PDF REPLICA HEADER --- */}
                            <div className="flex flex-row gap-10 items-start print:flex-row">
                                <div className="w-32 h-32 shrink-0">
                                    <img
                                        src="/rayhan.jpg"
                                        alt={person.name}
                                        className="w-full h-full object-cover rounded border border-slate-300 shadow-sm"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white uppercase mb-1 tracking-tight">{person.name}</h1>
                                    <p className="text-lg font-bold text-slate-700 dark:text-slate-300 uppercase mb-4">{person.title}</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                                        <div className="flex gap-2"><span>Email:</span> <span className="font-medium text-slate-800 dark:text-slate-200">{person.email}</span></div>
                                        <div className="flex gap-2"><span>Phone:</span> <span className="font-medium text-slate-800 dark:text-slate-200">{person.phone}</span></div>
                                        <div className="flex gap-2"><span>Github:</span> <span className="font-medium text-slate-800 dark:text-slate-200 underline lowercase">{person.github.replace('https://', '')}</span></div>
                                        <div className="flex gap-2"><span>Address:</span> <span className="font-medium text-slate-800 dark:text-slate-200">{person.address}</span></div>
                                    </div>
                                </div>
                            </div>

                            {/* --- SUMMARY --- */}
                            <section>
                                <h2 className="text-xl font-bold uppercase text-primary-900 dark:text-primary-400">Executive Summary</h2>
                                <div className="h-0.5 bg-primary-900 dark:bg-primary-400 w-full mb-4"></div>
                                <p className="text-sm text-slate-700 dark:text-slate-300 text-justify leading-relaxed">
                                    {person.objective}
                                </p>
                            </section>

                            {/* --- SKILLS --- */}
                            <section>
                                <h2 className="text-xl font-bold uppercase text-primary-900 dark:text-primary-400">Skills</h2>
                                <div className="h-0.5 bg-primary-900 dark:bg-primary-400 w-full mb-4"></div>
                                <div className="space-y-1 text-sm">
                                    {person.skills_categorized.map((cat, i) => (
                                        <div key={i} className="flex gap-2">
                                            <span className="font-bold shrink-0 min-w-[120px]">{cat.category}:</span>
                                            <span className="text-slate-700 dark:text-slate-300">{cat.items.join(', ')}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* --- WORK EXPERIENCE --- */}
                            <section>
                                <h2 className="text-xl font-bold uppercase text-primary-900 dark:text-primary-400">Experience</h2>
                                <div className="h-0.5 bg-primary-900 dark:bg-primary-400 w-full mb-4"></div>
                                <div className="space-y-8">
                                    {person.work_history.map((job, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between items-baseline mb-2">
                                                <h3 className="font-bold text-base text-slate-900 dark:text-white uppercase">{job.role}, <span className="text-slate-600 dark:text-slate-400 lowercase italic">{job.company}</span></h3>
                                                <span className="text-xs font-bold text-slate-600 dark:text-slate-400 whitespace-nowrap">{job.period}</span>
                                            </div>
                                            <ul className="list-disc list-outside ml-4 space-y-1">
                                                {job.points.map((p, j) => (
                                                    <li key={j} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: p }}></li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* --- PROJECTS --- */}
                            <section>
                                <h2 className="text-xl font-bold uppercase text-primary-900 dark:text-primary-400">Projects</h2>
                                <div className="h-0.5 bg-primary-900 dark:bg-primary-400 w-full mb-4"></div>
                                <div className="space-y-6">
                                    {person.projects.map((p, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="font-bold text-base text-slate-900 dark:text-white uppercase ">{p.title} | <span className="text-slate-600 dark:text-slate-400 lowercase italic text-sm no-underline">Role: {p.role}</span></h3>
                                                <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-primary-600 hover:underline">{p.url}</a>
                                            </div>
                                            <p className="text-xs text-slate-500 mb-2">{p.tech.join(' | ')}</p>
                                            <ul className="list-disc list-outside ml-4 space-y-1">
                                                {p.points.map((pt, j) => (
                                                    <li key={j} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: pt }}></li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* --- EDUCATION --- */}
                            <section>
                                <h2 className="text-xl font-bold uppercase text-primary-900 dark:text-primary-400">Education</h2>
                                <div className="h-0.5 bg-primary-900 dark:bg-primary-400 w-full mb-4"></div>
                                <div className="space-y-4">
                                    {person.academic.map((edu, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="font-bold text-base text-slate-900 dark:text-white uppercase">{edu.title}, <span className="text-slate-600 dark:text-slate-400 lowercase italic text-sm">{edu.inst}</span></h3>
                                                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{edu.year}</span>
                                            </div>
                                            <p className="text-xs text-slate-500">{edu.detail} | Result: {edu.res}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* --- PERSONAL INFO --- */}
                            <section>
                                <h2 className="text-xl font-bold uppercase text-primary-900 dark:text-primary-400">Personal Information</h2>
                                <div className="h-0.5 bg-primary-900 dark:bg-primary-400 w-full mb-4"></div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-x-10 text-sm">
                                    {person.personal.map((p, i) => (
                                        <div key={i} className="flex gap-2">
                                            <span className="font-bold shrink-0 min-w-[140px]">{p.label}:</span>
                                            <span className="text-slate-700 dark:text-slate-300">{p.value}</span>
                                        </div>
                                    ))}
                                    <div className="flex gap-2 md:col-span-2 mt-2">
                                        <span className="font-bold shrink-0 min-w-[140px] text-primary-900 dark:text-primary-400">Permanent Address:</span>
                                        <span className="text-slate-700 dark:text-slate-300">{person.permanent}</span>
                                    </div>
                                </div>
                            </section>

                            {/* --- REFERENCE --- */}
                            {/* <section>
                                <h2 className="text-xl font-bold uppercase text-primary-900 dark:text-primary-400">
                                    Reference
                                </h2>
                                <div className="h-0.5 bg-primary-900 dark:bg-primary-400 w-full mb-4"></div>

                                <div className="text-sm space-y-1">
                                    <div className="flex gap-2">
                                        <span className="font-bold min-w-[140px]">Name:</span>
                                        <span className="text-slate-700 dark:text-slate-300">
                                            {person.reference.name}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="font-bold min-w-[140px]">Organization:</span>
                                        <span className="text-slate-700 dark:text-slate-300">
                                            {person.reference.org}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="font-bold min-w-[140px]">Designation:</span>
                                        <span className="text-slate-700 dark:text-slate-300">
                                            {person.reference.pos}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="font-bold min-w-[140px]">Contact:</span>
                                        <span className="text-slate-700 dark:text-slate-300">
                                            {person.reference.phone}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="font-bold min-w-[140px]">Relationship:</span>
                                        <span className="text-slate-700 dark:text-slate-300">
                                            {person.reference.rel}
                                        </span>
                                    </div>
                                </div>
                            </section> */}


                        </div>
                    )}
                </div>

                {/* Footer Copy */}
                <div className="hidden print:block mt-12 text-center text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] border-t pt-8">
                    {person.name} — OFFICIAL {activeTab.toUpperCase()} — {person.phone} — DATE: {new Date().toLocaleDateString()}
                </div>

            </div>
        </div>
    );
};

export default Resume;
