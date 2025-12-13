import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-gray-400 font-sans pt-16 pb-12 border-t-4 border-primary">
       <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
             {/* Col 1: Contact Info */}
             <div className="space-y-6 lg:col-span-1">
                {/* Logo Area */}
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-white shadow-[0_0_10px_rgba(170,24,44,0.5)]">P</div>
                   <div className="flex flex-col">
                      <span className="text-white text-2xl font-bold leading-none tracking-tight">PCTE</span>
                      <span className="text-gray-400 text-[10px] tracking-[0.2em] font-bold uppercase mt-1">LUDHIANA</span>
                   </div>
                </div>

                <div className="space-y-5 text-[13px] leading-relaxed">
                   <div className="flex items-center gap-3 group">
                      <Phone className="w-4 h-4 text-gray-500 group-hover:text-primary transition-colors shrink-0" />
                      <span className="group-hover:text-gray-300 transition-colors">0161 - 2888500</span>
                   </div>
                   <div className="flex items-start gap-3 group">
                      <MapPin className="w-4 h-4 text-gray-500 group-hover:text-primary transition-colors shrink-0 mt-1" />
                      <span className="group-hover:text-gray-300 transition-colors">Campus-1, Baddowal, Ferozepur Road,<br/>Ludhiana-142021, Punjab, India</span>
                   </div>
                   <div className="flex items-start gap-3 group">
                      <MapPin className="w-4 h-4 text-gray-500 group-hover:text-primary transition-colors shrink-0 mt-1" />
                      <span className="group-hover:text-gray-300 transition-colors">Campus-2, Near Baddowal Cantt, Ferozepur Road, Ludhiana-142021, Punjab, India</span>
                   </div>
                   <div className="flex items-start gap-3 group">
                      <Mail className="w-4 h-4 text-gray-500 group-hover:text-primary transition-colors shrink-0 mt-1" />
                      <div className="flex flex-col group-hover:text-gray-300 transition-colors">
                        <a href="mailto:info@pcte.edu.in" className="hover:text-primary">info@pcte.edu.in</a>
                        <a href="mailto:admissions@pcte.edu.in" className="hover:text-primary">admissions@pcte.edu.in</a>
                      </div>
                   </div>
                </div>

                <div className="flex gap-4 pt-2">
                   <a href="#" className="w-9 h-9 border border-gray-700 rounded-full flex items-center justify-center hover:border-primary hover:bg-primary hover:text-white transition-all duration-300"><Facebook size={16} /></a>
                   <a href="#" className="w-9 h-9 border border-gray-700 rounded-full flex items-center justify-center hover:border-primary hover:bg-primary hover:text-white transition-all duration-300"><Instagram size={16} /></a>
                </div>
             </div>

             {/* Col 2: Courses Offered 1 */}
             <div className="lg:pl-8">
                <h3 className="text-primary text-lg font-bold mb-6 tracking-wide">Courses Offered</h3>
                <ul className="space-y-4 text-[13px]">
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">B.Tech CSE</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">B.Tech CE</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">B.Tech ME</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">B.Sc. MLS</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">B.Sc. FD</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">BAJMC</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">BTTM</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">BHMCT</Link></li>
                </ul>
             </div>

             {/* Col 3: Courses Offered 2 */}
             <div className="lg:pl-4">
                <h3 className="text-primary text-lg font-bold mb-6 tracking-wide opacity-0 hidden lg:block select-none">Courses Offered</h3>
                {/* Mobile header for this section if needed, but usually hidden in this layout style */}
                <h3 className="text-primary text-lg font-bold mb-6 tracking-wide lg:hidden">More Courses</h3>
                
                <ul className="space-y-4 text-[13px]">
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">BCA</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">BBA</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">B.Com Hon.</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">B.Pharma</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">MBA</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">MBA IB</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">D.Pharma</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">B.Tech AI/ML</Link></li>
                </ul>
             </div>

             {/* Col 4: For Students */}
             <div className="lg:pl-4">
                <h3 className="text-primary text-lg font-bold mb-6 tracking-wide">For Students</h3>
                <ul className="space-y-4 text-[13px]">
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Apply Now</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">How to Apply?</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">International Admissions</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Reach a Counsellor</Link></li>
                </ul>
                <div className="mt-8 flex items-center gap-3 text-xs text-gray-500 border border-gray-800 p-3 rounded bg-black/30">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_#22c55e]"></div>
                   <span>Over 7 million students</span>
                </div>
             </div>

             {/* Col 5: Students & Faculty */}
             <div className="lg:pl-4">
                <h3 className="text-primary text-lg font-bold mb-6 tracking-wide">Students & Faculty</h3>
                <ul className="space-y-4 text-[13px]">
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">E-Cell</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Campus Life</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">About Ludhiana</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Pay Fee Online</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">International Collaborations</Link></li>
                </ul>
             </div>
          </div>
       </div>
    </footer>
  );
};

export default Footer;
