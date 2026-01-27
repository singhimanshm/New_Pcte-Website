import React, { useState } from 'react';
import { ChevronDown, Plus, X } from 'lucide-react';

const AIML = () => {
  const [openAccordion, setOpenAccordion] = useState(null);

  const accordionData = [
    {
      title: "AI & ML CODING LABS",
      content: "Equipped with high-performance systems, these labs allow students to run deep learning models, perform real-time data analysis, and simulate AI applications like facial recognition, chatbot development, and recommendation engines. It's the space where theory turns into functional, working code."
    },
    {
      title: "DATA SCIENCE & VISUALIZATION LAB",
      content: "Students get hands-on with Python, R, Power BI, and more to clean, interpret, and visualise massive datasets. From stock market trends to social sentiment analysis, this lab helps them draw insights that drive decisions — a must-have skill for AI engineers and analysts."
    },
    {
      title: "AI PROJECT INCUBATION STUDIO",
      content: "A creative lab where students conceptualise, build, and test AI-powered prototypes — from smart apps to automation tools. The space is also used for hackathons, industry challenges, and collaborative projects with external mentors or international partners."
    },
    {
      title: "MACHINE LEARNING PLAYGROUND",
      content: "This environment lets students test supervised and unsupervised ML models, decision trees, and neural networks using real-world datasets. The goal? To understand how and why machines learn — and how to optimise that process."
    },
    {
      title: "MENTORSHIP & INDUSTRY CONNECT ZONE",
      content: "Weekly sessions with data scientists, AI engineers, and startup founders help students align classroom learning with current industry trends. These interactions often turn into internships, collaborative projects, or career guidance opportunities."
    }
  ];

  const countries = [
    "India", "United States", "Canada", "United Kingdom", "Australia",
    "Germany", "France", "United Arab Emirates", "Singapore", "Others"
  ];

  const programs = [
    "B.TECH AI & ML", "B.TECH(CSE)", "B.TECH(ME)", "B.TECH(CE)", "BHMCT",
    "MBA", "BBA", "BAJMC", "MCA", "BCA", "B.Sc.(FD)- FASHION DESIGNING",
    "MBA - IB", "B.COM (HONS.)", "D.PHARMACY", "B.PHARMACY", "B.Sc.MLS", "BTTM"
  ];

  return (
    <div className="font-sans antialiased bg-white">
      {/* SECTION 1: DARK HERO */}
      <section className="bg-[#1a1a1a] text-white py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Turn Curiosity into Code — Build the Future with AI & ML at PCTE!
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                From intelligent machines to real-time data solutions, PCTE's AI & ML program
                equips you with hands-on skills, global exposure, and the career edge
                needed in tomorrow's tech world.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-3 border-2 border-white font-semibold rounded hover:bg-white hover:text-black transition-all uppercase tracking-wider text-sm">
                  Download E-Brochure
                </button>
                <button className="px-8 py-3 bg-[#a80d0d] text-white font-semibold rounded hover:bg-red-800 transition-all uppercase tracking-wider text-sm">
                  Apply Now
                </button>
              </div>
            </div>

            <div className="md:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://pcte.edu.in/wp-content/uploads/2025/06/DSC0713-1-1024x562.jpg"
                  className="w-full h-auto object-cover"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=CSE+at+PCTE'; }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HIGHLIGHTS & CONTACT FORM */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-col lg:flex-row gap-16">

            <div className="lg:w-2/3">
              <h2 className="text-4xl font-light text-gray-800 mb-6 uppercase tracking-tight">
                Our <span className="text-[#a80d0d] font-bold">Program</span> Highlights
              </h2>
              <p className="text-gray-600 leading-relaxed mb-10 text-lg">
                The AI & ML specialisation within the B.Tech CSE program at PCTE offers
                a deep dive into technologies shaping the world — from natural language
                processing and computer vision to neural networks and generative AI.
                Designed in collaboration with industry experts, the program combines strong
                fundamentals with futuristic tools, ensuring that students graduate with
                the skills, mindset, and confidence to thrive in both global tech companies
                and emerging startups.
              </p>

              <div className="space-y-4 mb-10">
                {accordionData.map((item, index) => (
                  <div key={index} className="rounded-lg shadow-md overflow-hidden border border-gray-100">
                    <button
                      onClick={() => setOpenAccordion(openAccordion === index ? null : index)}
                      className={`w-full flex items-center justify-between p-5 transition-all ${openAccordion === index ? 'bg-[#a80d0d] text-white' : 'bg-[#1a1a1a] text-white hover:bg-black'}`}
                    >
                      <span className="font-bold tracking-widest text-sm text-left">{item.title}</span>
                      {openAccordion === index ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </button>
                    {openAccordion === index && (
                      <div className="p-6 bg-gray-50 border-x border-b border-gray-200 text-gray-700 leading-relaxed text-base">
                        {item.content}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button className="bg-[#a80d0d] text-white px-10 py-4 rounded font-bold uppercase tracking-widest text-sm hover:bg-red-800 transition-all shadow-xl">
                Download Our E-Brochure
              </button>
            </div>

            <div className="lg:w-1/3">
              <div className="bg-white p-8 rounded-lg shadow-2xl border border-gray-50 sticky top-10">
                <form className="space-y-8">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Enter Full Name *</label>
                    <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#a80d0d]" />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Phone *</label>
                    <div className="flex gap-2">
                      <span className="flex items-center gap-1 text-gray-500 border-b border-gray-300 pb-2">🇺🇸 <ChevronDown size={14} /></span>
                      <input type="tel" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#a80d0d]" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Email Address *</label>
                    <input type="email" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#a80d0d]" />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Program of Interest *</label>
                    <select className="w-full border-b border-gray-300 py-2 text-gray-600 focus:outline-none bg-transparent appearance-none cursor-pointer">
                      <option value="">Enter the program of interest</option>
                      {programs.map((p, i) => <option key={i} value={p}>{p}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Country</label>
                    <select className="w-full border-b border-gray-300 py-2 text-gray-600 focus:outline-none bg-transparent appearance-none cursor-pointer">
                      <option value="">Select country</option>
                      {countries.map((c, i) => <option key={i} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Message</label>
                    <textarea rows="4" className="w-full border border-gray-200 rounded p-3 mt-2 focus:outline-none focus:border-[#a80d0d] bg-gray-50"></textarea>
                  </div>

                  <div className="bg-white border border-gray-200 p-4 flex items-center justify-between rounded shadow-sm">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="w-6 h-6 border-gray-300 rounded" />
                      <span className="text-sm text-gray-600">I'm not a robot</span>
                    </div>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/ad/RecaptchaLogo.svg" alt="reCAPTCHA" className="w-8 h-8 opacity-60" />
                  </div>

                  <button className="bg-[#a80d0d] text-white w-full py-4 rounded font-bold uppercase tracking-widest text-lg hover:bg-red-800 transition-all shadow-md">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AIML;