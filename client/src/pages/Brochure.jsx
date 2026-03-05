import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Brochure = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    program: ''
  });

  const countryCodes = [
    { code: '+91', name: 'India', flag: '🇮🇳' },
    { code: '+1', name: 'USA', flag: '🇺🇸' },
    { code: '+44', name: 'UK', flag: '🇬🇧' },
    { code: '+61', name: 'Australia', flag: '🇦🇺' },
    { code: '+1', name: 'Canada', flag: '🇨🇦' },
    { code: '+971', name: 'UAE', flag: '🇦🇪' },
    { code: '+65', name: 'Singapore', flag: '🇸🇬' },
    { code: '+49', name: 'Germany', flag: '🇩🇪' },
    { code: '+33', name: 'France', flag: '🇫🇷' },
    { code: '+81', name: 'Japan', flag: '🇯🇵' },
    { code: '+86', name: 'China', flag: '🇨🇳' },
    { code: '+7', name: 'Russia', flag: '🇷🇺' },
    { code: '+55', name: 'Brazil', flag: '🇧🇷' },
    { code: '+27', name: 'South Africa', flag: '🇿🇦' },
    { code: '+82', name: 'South Korea', flag: '🇰🇷' },
    { code: '+39', name: 'Italy', flag: '🇮🇹' },
    { code: '+34', name: 'Spain', flag: '🇪🇸' },
    { code: '+41', name: 'Switzerland', flag: '🇨🇭' },
    { code: '+64', name: 'New Zealand', flag: '🇳🇿' },
  ];

  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required.';
    if (!formData.phone) newErrors.phone = 'Phone number is required.';
    if (!formData.email) newErrors.email = 'Email address is required.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // Handle download logic here
    console.log('Form Submitted:', formData);
    alert('Thank you! Your brochure download will start shortly.');
  };

  const programs = [
    "Engineering",
    "Management (BBA/MBA)",
    "Computer Applications (BCA/MCA)",
    "Commerce",
    "Pharmacy",
    "Hotel Management",
    "Fashion Design",
    "Journalism & Mass Comm",
    "Medical Lab Sciences"
  ];

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Dark Hero Section (Matches Image 0) */}
      <section className="bg-[#1a1c23] py-8 md:py-12 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-white text-3xl md:text-5xl font-bold tracking-tight">
            E-Brochure
          </h1>
        </div>
      </section>

      {/* Breadcrumb Section */}
      <nav className="border-b border-gray-100 bg-white">
        <div className="container mx-auto px-4 py-2 text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <Link to="/" className="hover:text-red-700">Home</Link>
            <span>›</span>
            <span className="text-gray-400 font-medium">E-Brochure</span>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 mb-8 max-w-4xl">
        <div className="bg-white rounded-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 border-b pb-4">Download Prospectus</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-gray-700">
                Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="E.g. Ram Singh"
                className={`w-full px-4 py-2.5 border ${errors.name ? 'border-red-300' : 'border-gray-200'} rounded-sm focus:outline-none focus:border-primary transition-colors`}
              />
              {errors.name && (
                <p className="text-red-600 bg-red-50 px-3 py-1 text-[13px] mt-1 border border-red-100">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Phone Field */}
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-gray-700">
                Phone <span className="text-red-600">*</span>
              </label>
              <div className="relative flex">
                <div className="relative group">
                  <button
                    type="button"
                    className="flex items-center h-full px-3 border border-r-0 border-gray-200 bg-gray-50 rounded-l-sm hover:bg-gray-100 transition-colors h-full min-w-[80px]"
                  >
                    <span className="mr-1">{selectedCountry.flag}</span>
                    <span className="text-sm font-medium">{selectedCountry.code}</span>
                    <ChevronDown size={14} className="ml-1 text-gray-400" />
                  </button>
                  {/* Dropdown for Countries */}
                  <div className="absolute top-full left-0 z-50 w-48 max-h-60 overflow-y-auto bg-white border border-gray-200 shadow-xl hidden group-hover:block rounded-sm">
                    {countryCodes.map((c, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center text-sm"
                        onClick={() => setSelectedCountry(c)}
                      >
                        <span className="mr-2">{c.flag}</span>
                        <span className="flex-1">{c.name}</span>
                        <span className="text-gray-400">{c.code}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="E.g. +91 0000 000 00 0"
                  className={`w-full px-4 py-2.5 border ${errors.phone ? 'border-red-300' : 'border-gray-200'} rounded-r-sm focus:outline-none focus:border-primary transition-colors`}
                />
              </div>
              {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-gray-700">
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="E.g. ramsingh@gmail.com"
                className={`w-full px-4 py-2.5 border ${errors.email ? 'border-red-300' : 'border-gray-200'} rounded-sm focus:outline-none focus:border-primary transition-colors`}
              />
              {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Program Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-gray-700">
                Program of Interest
              </label>
              <div className="relative">
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-200 bg-gray-50 rounded-sm appearance-none focus:outline-none focus:border-primary text-gray-600 cursor-pointer text-sm font-medium"
                >
                  <option value="">Enter the program of interest</option>
                  {programs.map((p, i) => (
                    <option key={i} value={p}>{p}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <ChevronDown size={18} className="text-gray-400" />
                </div>
              </div>
            </div>

            {/* Download Button */}
            <div className="pt-2">
              <a
                href="/E-brouchers/pcte-brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-2.5 bg-[#8B0000] text-white font-bold uppercase tracking-widest rounded-sm hover:bg-red-800 transition-colors shadow-lg text-sm active:scale-95 text-center"
              >
                Download Brochure
              </a>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Brochure;
