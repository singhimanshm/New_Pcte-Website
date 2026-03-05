import React from 'react';

const AdmissionsInquiry = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="bg-secondary rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
                    <div className="lg:w-1/2 p-12 text-white">
                        <h2 className="text-4xl font-bold mb-6">Admissions Open for 2026</h2>
                        <p className="text-lg opacity-90 mb-8">
                            Take the first step towards a successful career. Our counselors are ready to help you choose the right program.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-sm font-bold">1</span>
                                <span>Choose from 30+ Undergraduate & Postgraduate programs</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-sm font-bold">2</span>
                                <span>Get detailed information about scholarships</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-sm font-bold">3</span>
                                <span>Complete your application process online</span>
                            </li>
                        </ul>
                    </div>
                    <div className="lg:w-1/2 bg-gray-50 p-12">
                        <h3 className="text-2xl font-bold text-secondary mb-6">Enquire Now</h3>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" required />
                                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" required />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" required />
                                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                                    <option>Select Course</option>
                                    <option>MBA</option>
                                    <option>B.Tech CSE</option>
                                    <option>BBA</option>
                                    <option>Hotel Management</option>
                                </select>
                            </div>
                            <textarea placeholder="Your Message" rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"></textarea>
                            <a
                                href="https://crm.pcte.edu.in/form/C1776F3B-F400-4F6B-9D84-D2FB4D9A3BC8"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full text-center bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary/90 transition-colors uppercase tracking-wider"
                            >
                                Submit Inquiry
                            </a>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdmissionsInquiry; 
