import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTrash, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const BIN_ID = "695a2722d0ea881f405352a3";
const ACCESS_KEY = "$2a$10$9IKu1tfx6fWbA6wn/22gAuFWVgjPFv2NDpAir8tsALEZMIdeWHWNy";

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch messages from JSONBin
  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
        method: "GET",
        headers: {
          "X-Access-Key": ACCESS_KEY,
        },
      });
      const data = await res.json();
      const msgs = data.record || [];
      // Sort by newest first
      msgs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      setMessages(msgs);
    } catch (err) {
      console.error("Error fetching messages:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Clear all messages
  const clearAllMessages = async () => {
    if (!window.confirm("Are you sure you want to delete all messages?")) return;
    try {
      await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Access-Key": ACCESS_KEY,
        },
        body: JSON.stringify([]), // empty array
      });
      setMessages([]);
    } catch (err) {
      console.error("Error clearing messages:", err);
    }
  };

  // Delete single message
  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      const updatedMessages = messages.filter(msg => msg.id !== id);
      await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Access-Key": ACCESS_KEY,
        },
        body: JSON.stringify(updatedMessages),
      });
      setMessages(updatedMessages);
    } catch (err) {
      console.error("Error deleting message:", err);
    }
  };

  const formatDate = (isoString) => new Date(isoString).toLocaleString();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-600 dark:text-slate-300">
        Loading messages...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white p-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <Link to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium">
            <FaArrowLeft /> Back to Website
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            Visitor Messages
          </h1>
          <button
            onClick={clearAllMessages}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <FaTrash /> Clear All
          </button>
        </div>

        {messages.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <p className="text-slate-500 dark:text-slate-400 text-lg">No messages received yet.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-white">{msg.name}</h3>
                    <p className="text-primary-600 font-medium">{msg.email}</p>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">
                    {formatDate(msg.timestamp)}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg relative">
                  <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">{msg.message}</p>
                  <button
                    onClick={() => deleteMessage(msg.id)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminMessages;
