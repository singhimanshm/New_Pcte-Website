import React from 'react';
import { MessageSquare, Mail, Phone } from 'lucide-react';

const Grievance = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Grievance Addressal Form</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <MessageSquare className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Submit Your Grievance</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                We take all grievances seriously and are committed to resolving them promptly and fairly. Please use the form below to submit your grievance, and our team will address it within the stipulated time frame.
              </p>
            </div>

            <div className="bg-white border-2 border-primary rounded-lg p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Phone</label>
                  <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Grievance Details</label>
                  <textarea rows="6" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"></textarea>
                </div>
                <button type="submit" className="w-full px-6 py-3 bg-primary text-white font-bold uppercase hover:bg-red-800 transition-colors rounded-sm">
                  Submit Grievance
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Grievance;

