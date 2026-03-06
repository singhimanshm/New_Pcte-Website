import React from 'react';
import { motion } from 'framer-motion';

const Enquire = () => {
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
          >
            <iframe
              src="https://crm.pcte.edu.in/form/C1776F3B-F400-4F6B-9D84-D2FB4D9A3BC8"
              width="100%"
              height="600"
              frameBorder="0"
              style={{ border: 'none', borderRadius: '8px' }}
              title="Admission Enquiry Form 2026"
            />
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
