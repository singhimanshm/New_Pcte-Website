import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add success toast or notification logic here
  };

  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      details: "0161 - 2888500",
      subDetails: "Mon-Sat: 9:00 AM - 5:00 PM",
      link: "tel:01612888500"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      details: "info@pcte.edu.in",
      subDetails: "admissions@pcte.edu.in",
      link: "mailto:info@pcte.edu.in"
    }
  ];

  const campuses = [
    {
      title: "Campus – 1",
      address: "Baddowal, Ferozepur Road, Ludhiana – 142021, Punjab, India",
      icon: <MapPin className="w-6 h-6" />
    },
    {
      title: "Campus – 2",
      address: "Near Baddowal Cantt, Ferozepur Road, Ludhiana – 142021",
      icon: <MapPin className="w-6 h-6" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Dark Hero Section */}
      <section className="bg-[#1a1c23] py-12 md:py-16 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-3xl md:text-5xl font-bold uppercase tracking-wide"
          >
            Contact PCTE
          </motion.h1>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12 relative z-30 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Left: Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-secondary mb-8 flex items-center gap-2">
                <MessageSquare className="text-primary" />
                Contact Information
              </h3>

              <div className="space-y-8">
                {contactMethods.map((method, idx) => (
                  <motion.a
                    variants={itemVariants}
                    key={idx}
                    href={method.link}
                    className="flex items-start gap-4 group transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                      {method.icon}
                    </div>
                    <div>
                      <p className="font-bold text-secondary text-lg group-hover:text-primary transition-colors">{method.title}</p>
                      <p className="text-gray-600 font-medium">{method.details}</p>
                      <p className="text-gray-400 text-sm">{method.subDetails}</p>
                    </div>
                  </motion.a>
                ))}

                <hr className="border-gray-100" />

                {campuses.map((campus, idx) => (
                  <motion.div variants={itemVariants} key={idx} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary shadow-sm">
                      {campus.icon}
                    </div>
                    <div>
                      <p className="font-bold text-secondary text-lg">{campus.title}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{campus.address}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-gray-100">
                <div className="flex gap-4">
                  <div className="flex-1 bg-gray-50 p-4 rounded-xl text-center">
                    <Globe className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-bold text-secondary uppercase tracking-wider">Socials</p>
                    <div className="flex justify-center gap-2 mt-2">
                      {/* Add social tiny icons here if needed */}
                    </div>
                  </div>
                  <div className="flex-1 bg-gray-50 p-4 rounded-xl text-center">
                    <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-bold text-secondary uppercase tracking-wider">Office</p>
                    <p className="text-[10px] text-gray-500 mt-1 font-bold">24/7 SUPPORT</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Location CTA Card */}
            <motion.div
              variants={itemVariants}
              className="bg-primary rounded-2xl p-8 text-white shadow-xl overflow-hidden relative group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 transform group-hover:scale-110 transition-transform">
                <MapPin size={120} />
              </div>
              <h4 className="text-2xl font-bold mb-4 relative z-10">Visit Our Campus</h4>
              <p className="text-white/80 mb-6 relative z-10 leading-relaxed">
                Take a physical tour of our state-of-the-art facilities and meet our expert faculty.
              </p>
              <Link
                to="/contact/map"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-bold rounded-lg hover:shadow-lg transition-all relative z-10"
              >
                Get Directions
              </Link>
            </motion.div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100"
            >
              <div className="mb-10">
                <h3 className="text-3xl font-bold text-secondary mb-2">Send us a Message</h3>
                <p className="text-gray-500">We usually respond within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider">Subject</label>
                  <input
                    type="text"
                    placeholder="Admission Inquiry"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider">Message</label>
                  <textarea
                    rows="5"
                    placeholder="How can we help you?"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto px-10 py-4 bg-secondary text-white font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-black transition-all shadow-md active:scale-95 group"
                >
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;

