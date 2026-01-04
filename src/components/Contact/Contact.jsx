import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const BIN_ID = "695a2722d0ea881f405352a3";
const ACCESS_KEY = "$2a$10$9IKu1tfx6fWbA6wn/22gAuFWVgjPFv2NDpAir8tsALEZMIdeWHWNy";

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      id: crypto.randomUUID(),
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
      timestamp: new Date().toISOString(),
    };
 toast.success(`Thanks for your message, ${formData.name}`);
    if (!validateEmail(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    try {
      // 1️⃣ Fetch existing messages from JSONBin
      const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
        method: "GET",
        headers: {
          "X-Access-Key": ACCESS_KEY,
        },
      });
      const data = await res.json();
      const existingMessages = data.record || [];

      // 2️⃣ Add the new message
      const updatedMessages = [...existingMessages, formData];

      // 3️⃣ Update the bin
      await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Access-Key": ACCESS_KEY,
        },
        body: JSON.stringify(updatedMessages),
      });

     // toast.success(`Thanks for your message, ${formData.name}`);
      e.target.reset();
    } catch (error) {
      //console.error("Error saving message:", error);
     // toast.error("Something went wrong. Please try again.");
    }

    setIsLoading(false);
  };

  return (
    <section id="contact" className="section bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container-custom">
        <h2 className="section-title">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Let's Talk</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-8 text-lg">
              I'm open to new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white">Email</h4>
                  <a href="mailto:rayhanuddin226@gmail.com" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-colors">
                    rayhanuddin226@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white">Location</h4>
                  <p className="text-slate-600 dark:text-slate-400">Panthapath, Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-slate-800 dark:text-white"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-slate-800 dark:text-white"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-slate-800 dark:text-white resize-none"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary justify-center w-full disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Sending...' : (
                  <>Send Message <FaPaperPlane className="text-sm" /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
