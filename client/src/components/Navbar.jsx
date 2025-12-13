import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Menu, X, Facebook, Twitter, Instagram, Youtube, Linkedin, Phone, Mail } from 'lucide-react';
import pctelogo from '@assets/Logo_1765624972552.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState({});
  const location = useLocation();

  const toggleMobileSubmenu = (index) => {
    setMobileSubmenu(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const menuItems = [
    {
      title: "Home",
      path: "/",
      isHome: true
    },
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
    },
    {
      title: "Enquire",
      path: "/enquire"
    },
    {
      title: "Placements",
      path: "/placements"
    },
    {
      title: "Contact Us",
      path: "/contact",
      submenu: [
        { title: "Contact Details", path: "/contact/details" },
        { title: "Location Map", path: "/contact/map" }
      ]
    }
  ];

  return (
    <header className="w-full font-sans shadow-md relative z-50 bg-white">
      {/* Main Navbar */}
      <div className="border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center shrink-0">
               <img src={pctelogo} alt="PCTE Group of Institutes" className="h-16 w-auto object-contain" />
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden xl:flex items-center gap-1">
              {menuItems.map((item, index) => (
                <div key={index} className="group relative">
                  <Link 
                    to={item.path} 
                    className={`flex items-center px-3 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors relative
                      ${item.isHome ? 'text-primary' : 'text-gray-800 hover:text-primary'}
                      ${item.isHome ? 'after:content-[""] after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[3px] after:bg-primary' : ''}
                    `}
                  >
                    {item.title}
                    {item.submenu && <ChevronDown size={14} strokeWidth={3} className="ml-0.5 mt-0.5" />}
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
                to="/photo-tour" 
                className="ml-2 px-5 py-3 bg-black text-white text-[13px] font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
              >
                Photo Tour
              </Link>

              <Link 
                to="/brochure" 
                className="ml-2 px-5 py-3 bg-primary text-white text-[13px] font-bold uppercase tracking-wider hover:bg-red-800 transition-colors"
              >
                E-Brochure
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="xl:hidden text-gray-700 hover:text-primary transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="xl:hidden bg-white fixed inset-0 top-24 z-40 overflow-y-auto pb-20 border-t border-gray-100">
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
            <div className="pt-4 flex flex-col gap-2">
              <Link 
                to="/photo-tour" 
                className="block w-full text-center py-3 bg-black text-white font-bold uppercase tracking-wider"
                onClick={() => setIsOpen(false)}
              >
                Photo Tour
              </Link>
              <Link 
                to="/brochure" 
                className="block w-full text-center py-3 bg-primary text-white font-bold uppercase tracking-wider"
                onClick={() => setIsOpen(false)}
              >
                E-Brochure
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
