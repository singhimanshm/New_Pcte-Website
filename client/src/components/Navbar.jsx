import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, Menu, X, Facebook, Twitter, Instagram, Youtube, Linkedin, Phone, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState({});

  const toggleMobileSubmenu = (index) => {
    setMobileSubmenu(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const menuItems = [
    {
      title: "About",
      path: "/about",
      submenu: [
        { title: "About Us", path: "/about/us" },
        { title: "NIRF", path: "/about/nirf" },
        { title: "IKS", path: "/about/iks" },
        { title: "ICMR", path: "/about/icmr" },
        { title: "Why PCTE?", path: "/about/why-pcte" },
        { title: "Trust Members", path: "/about/trust-members" },
        { title: "Advisory Board", path: "/about/advisory-board" },
        { title: "Approval Letters", path: "/about/approval-letters" },
        { title: "Committees", path: "/about/committees" },
        { title: "Grievance Addressal Form", path: "/about/grievance" },
        { title: "Mandatory Disclosure", path: "/about/disclosure" },
        { title: "E-Cell", path: "/about/e-cell" },
        { title: "Transportation", path: "/about/transportation" },
        { title: "Hostels & Guest House", path: "/about/hostels" },
        { title: "International Collaborations", path: "/about/collaborations" },
        { title: "Directions", path: "/about/directions" },
      ]
    },
    {
      title: "Courses",
      path: "/courses",
      submenu: [
        {
          title: "Engineering",
          submenu: [
            { title: "Computer Science Engineering", path: "/courses/engineering/cse" },
            { title: "AI & ML", path: "/courses/engineering/ai-ml" },
            { title: "Mechanical Engineering", path: "/courses/engineering/mechanical" },
            { title: "Civil Engineering", path: "/courses/engineering/civil" },
          ]
        },
        {
          title: "UG Courses",
          submenu: [
            { title: "BCA", path: "/courses/ug/bca" },
            { title: "BBA", path: "/courses/ug/bba" },
            { title: "B.Com (Hons)", path: "/courses/ug/bcom" },
            { title: "B.Pharmacy", path: "/courses/ug/bpharm" },
            { title: "Fashion Design", path: "/courses/ug/fashion" },
            { title: "B.Sc. Medical Lab Sciences", path: "/courses/ug/mls" },
            { title: "Tourism & Travel Management", path: "/courses/ug/tourism" },
            { title: "Journalism & Mass Communication", path: "/courses/ug/journalism" },
            { title: "Hotel Management & Catering Technology", path: "/courses/ug/hmct" },
          ]
        },
        {
          title: "PG Courses",
          submenu: [
            { title: "MBA", path: "/courses/pg/mba" },
            { title: "MBA – International Business", path: "/courses/pg/mba-ib" },
          ]
        },
        {
          title: "Diploma Courses",
          submenu: [
            { title: "Diploma in Pharmacy", path: "/courses/diploma/pharmacy" },
          ]
        }
      ]
    },
    {
      title: "Life at PCTE",
      path: "/life-at-pcte",
      submenu: [
        { title: "Glorious Stars at PCTE", path: "/life/stars" },
        { title: "Dr. DR Singh Memorial British Parliamentary Debate", path: "/life/debate" },
        { title: "Teaching Abroad – International Teaching Jobs", path: "/life/teaching-abroad" },
      ]
    },
    {
      title: "Admission",
      path: "/admission",
      submenu: [
        { title: "Apply Now", path: "/admission/apply" },
        { title: "Pay Now", path: "/admission/pay" },
        { title: "Scholarship Scheme", path: "/admission/scholarship" },
      ]
    }
  ];

  return (
    <header className="w-full font-sans shadow-md relative z-50">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-xs font-medium">
          <div className="flex space-x-6">
            <span className="flex items-center gap-1"><Phone size={14} /> +91-161-2888500</span>
            <span className="flex items-center gap-1"><Mail size={14} /> info@pcte.edu.in</span>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-accent transition-colors"><Facebook size={16} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Twitter size={16} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Instagram size={16} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Youtube size={16} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Linkedin size={16} /></a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
               {/* Placeholder Logo */}
               <div className="flex items-center gap-2">
                 <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl border-4 border-gray-100 shadow-sm">
                   P
                 </div>
                 <div className="flex flex-col">
                   <span className="text-2xl font-bold text-primary leading-none tracking-tight">PCTE</span>
                   <span className="text-[10px] text-gray-500 font-semibold tracking-widest uppercase">Group of Institutes</span>
                 </div>
               </div>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item, index) => (
                <div key={index} className="group relative">
                  <Link 
                    to={item.path} 
                    className="nav-link group-hover:text-primary flex items-center gap-1"
                  >
                    {item.title}
                    {item.submenu && <ChevronDown size={12} strokeWidth={3} className="mt-0.5" />}
                  </Link>
                  
                  {/* Level 1 Dropdown */}
                  {item.submenu && (
                    <div className="dropdown-menu w-64 pt-2">
                      <div className="bg-white shadow-xl border-t-4 border-primary py-2 rounded-b-sm">
                        {item.submenu.map((subItem, subIndex) => (
                          <div key={subIndex} className="relative group/sub">
                            <Link 
                              to={subItem.path || '#'} 
                              className="block px-6 py-3 text-sm text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 flex justify-between items-center"
                            >
                              {subItem.title}
                              {subItem.submenu && <ChevronRight size={14} />}
                            </Link>

                            {/* Level 2 Dropdown (Right Side) */}
                            {subItem.submenu && (
                              <div className="absolute left-full top-0 w-64 invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 transition-all duration-200 transform translate-x-2 group-hover/sub:translate-x-0 z-50">
                                <div className="bg-white shadow-xl border-t-4 border-primary py-2 ml-1 rounded-sm">
                                  {subItem.submenu.map((deepItem, deepIndex) => (
                                    <Link 
                                      key={deepIndex}
                                      to={deepItem.path} 
                                      className="block px-6 py-3 text-sm text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                                    >
                                      {deepItem.title}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              <Link 
                to="/contact" 
                className="ml-4 px-6 py-2.5 bg-primary text-white text-sm font-bold uppercase tracking-wider rounded-sm hover:bg-red-800 transition-colors shadow-sm"
              >
                Contact Us
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-gray-700 hover:text-primary transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden bg-white fixed inset-0 top-[112px] z-40 overflow-y-auto pb-20">
          <div className="container mx-auto px-4 py-4 space-y-1">
            {menuItems.map((item, index) => (
              <div key={index} className="border-b border-gray-100 last:border-0">
                <div 
                  className="flex justify-between items-center py-3 px-2 text-gray-800 font-semibold hover:text-primary cursor-pointer"
                  onClick={() => item.submenu && toggleMobileSubmenu(index)}
                >
                  <Link to={item.path} onClick={(e) => item.submenu && e.preventDefault()}>
                    {item.title}
                  </Link>
                  {item.submenu && (
                    <ChevronDown 
                      size={16} 
                      className={`transition-transform duration-200 ${mobileSubmenu[index] ? 'rotate-180' : ''}`}
                    />
                  )}
                </div>
                
                {/* Mobile Submenu */}
                {item.submenu && mobileSubmenu[index] && (
                  <div className="bg-gray-50 pl-4 py-2 space-y-1">
                    {item.submenu.map((subItem, subIndex) => (
                      <div key={subIndex}>
                        <div 
                          className="flex justify-between items-center py-2 px-2 text-sm text-gray-600 hover:text-primary cursor-pointer"
                          onClick={() => subItem.submenu && toggleMobileSubmenu(`${index}-${subIndex}`)}
                        >
                          <Link to={subItem.path || '#'} onClick={(e) => subItem.submenu && e.preventDefault()}>
                             {subItem.title}
                          </Link>
                          {subItem.submenu && <ChevronDown size={14} />}
                        </div>
                        
                        {/* Mobile Level 2 Submenu */}
                        {subItem.submenu && mobileSubmenu[`${index}-${subIndex}`] && (
                          <div className="bg-gray-100 pl-4 py-2 border-l-2 border-primary ml-2">
                             {subItem.submenu.map((deepItem, deepIndex) => (
                               <Link 
                                 key={deepIndex}
                                 to={deepItem.path}
                                 className="block py-2 px-2 text-sm text-gray-500 hover:text-primary"
                                 onClick={() => setIsOpen(false)}
                               >
                                 {deepItem.title}
                               </Link>
                             ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link 
                to="/contact" 
                className="block w-full text-center py-3 bg-primary text-white font-bold uppercase tracking-wider rounded-sm"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
