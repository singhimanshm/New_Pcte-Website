import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Phone, Mail, BookOpen, Globe, MessageCircle, Info } from 'lucide-react';
import pctelogo from '@assets/Pcte_logo.jpg';

const Enquire = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneCode: '+91',
    phone: '',
    email: '',
    program: '',
    country: '',
    message: ''
  });

  const programs = [
    "B.Pharmacy", "B.Sc.MLS", "BTTM", "BHMCT", "MBA", "BBA", "BAJMC", "MCA", "BCA",
    "B.Sc.(FD)- Fashion Designing", "MBA-IB", "B.Com(HONS.)", "B.SC.(BioTechnology)",
    "B.TECH(ME)", "B.TECH(CSE)", "B.Tech(CE)", "D.PHARMACY", "B.Tech AI & ML"
  ];

  const countries = [
    { name: "India", code: "+91" },
    { name: "Afghanistan", code: "+93" },
    { name: "Canada", code: "+1" },
    { name: "United Kingdom", code: "+44" },
    { name: "United States", code: "+1" },
    { name: "Australia", code: "+61" },
    // Simplified for the demo, kept the core logic
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Enquiry submitted:', formData);
    // Success handling
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Dark Hero Section */}
      <section className="bg-[#1a1c23] py-12 md:py-16 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-3xl md:text-5xl font-bold uppercase tracking-wide"
          >
            Admission Enquiry
          </motion.h1>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-10 relative z-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row"
          >
            {/* Left: Info Sidebar */}
            <div className="md:w-1/3 bg-secondary p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                  <Info className="text-primary" />
                  Why Enquire?
                </h3>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0"><BookOpen size={16} /></div>
                    <p className="text-sm text-gray-300">Get detailed course structures and syllabus information.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0"><Globe size={16} /></div>
                    <p className="text-sm text-gray-300">Understand international placement opportunities.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0"><MessageCircle size={16} /></div>
                    <p className="text-sm text-gray-300">One-on-one counseling with our expert advisors.</p>
                  </li>
                </ul>
              </div>

              <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-xs text-white/50">"Join 20,000+ alumni who turned their enquiries into successful global careers."</p>
              </div>
            </div>

            {/* Right: The Form */}
            <div className="md:w-2/3 p-10 md:p-14">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="text-xs font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
                      <User size={14} className="text-primary" /> Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-4 bg-gray-50 border-b-2 border-gray-200 focus:border-primary focus:bg-white outline-none transition-all font-medium rounded-t-lg"
                      required
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="text-xs font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
                      <Mail size={14} className="text-primary" /> Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rahul@example.com"
                      className="w-full px-4 py-4 bg-gray-50 border-b-2 border-gray-200 focus:border-primary focus:bg-white outline-none transition-all font-medium rounded-t-lg"
                      required
                    />
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="text-xs font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
                      <Phone size={14} className="text-primary" /> Contact Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        name="phoneCode"
                        value={formData.phoneCode}
                        onChange={handleChange}
                        className="bg-gray-50 border-b-2 border-gray-200 focus:border-primary px-2 font-bold text-sm outline-none"
                      >
                        {countries.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
                      </select>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Mobile Number"
                        className="w-full px-4 py-4 bg-gray-50 border-b-2 border-gray-200 focus:border-primary focus:bg-white outline-none transition-all font-medium rounded-t-lg"
                        required
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="text-xs font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
                      <BookOpen size={14} className="text-primary" /> Program
                    </label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-gray-50 border-b-2 border-gray-200 focus:border-primary focus:bg-white outline-none transition-all font-medium rounded-t-lg cursor-pointer appearance-none"
                      required
                    >
                      <option value="">Select Course</option>
                      {programs.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </motion.div>
                </div>

                <motion.div variants={itemVariants} className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
                    <MessageCircle size={14} className="text-primary" /> Your Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Tell us about your career goals..."
                    className="w-full px-4 py-4 bg-gray-50 border-b-2 border-gray-200 focus:border-primary focus:bg-white outline-none transition-all font-medium rounded-t-lg resize-none"
                  ></textarea>
                </motion.div>

                <motion.button
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-primary text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-red-800 transition-all shadow-xl shadow-primary/20 group uppercase tracking-widest text-sm"
                >
                  Submit Inquiry
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Trust Footer */}
          <div className="mt-12 text-center">
            <p className="text-gray-400 text-sm font-medium">By submitting, you agree to our <span className="text-primary hover:underline cursor-pointer">Privacy Policy</span> and <span className="text-primary hover:underline cursor-pointer">Terms of Service</span>.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enquire;
