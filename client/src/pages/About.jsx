import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Target, Eye, Users, Shield, GraduationCap, ArrowRight } from 'lucide-react';

const About = () => {

  const coreValues = [
    {
      title: "Our Mission",
      description: "To develop professional leaders through excellent teaching, research, and innovation while fostering a global mindset.",
      icon: <Target className="w-6 h-6 text-white" />,
      color: "bg-[#880000]"
    },
    {
      title: "Our Vision",
      description: "To be a world-class institution known for academic excellence, holistic development, and societal impact.",
      icon: <Eye className="w-6 h-6 text-white" />,
      color: "bg-black"
    }
  ];

  const highlights = [
    { title: "NIRF Ranked", link: "/about/nirf" },
    { title: "IKS Center", link: "/about/iks" },
    { title: "ICMR Research", link: "/about/icmr" },
    { title: "Why PCTE?", link: "/about/why-pcte" },
    { title: "Trust Members", link: "/about/trust-members" },
    { title: "Global Alliances", link: "/about/collaborations" }
  ];

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Dark Hero Section */}
      <section className="bg-[#1a1c23] py-12 md:py-16 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-3xl md:text-5xl font-bold uppercase tracking-wide"
          >
            About PCTE
          </motion.h1>
        </div>
      </section>

      {/* Breadcrumb Section */}
      <nav className="border-b border-gray-100 bg-gray-50/50">
        <div className="container mx-auto px-4 py-3 text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <Link to="/" className="hover:text-red-700 transition-colors">Home</Link>
            <span className="text-gray-300">›</span>
            <span className="text-gray-400 font-medium">About</span>
          </div>
        </div>
      </nav>

      {/* Intro Section */}
      <main className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-[#880000] text-3xl md:text-4xl font-bold mb-6">
              Nurturing Excellence <br />
              <span className="text-black">Since 1999</span>
            </h2>
            <div className="w-20 h-1 bg-[#880000] mb-8"></div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              PCTE Group of Institutes is a premier institution in North India, dedicated to providing professional education that meets global standards. With a focus on experiential learning and industry readiness, we empower our students to lead in their respective fields.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Approved by AICTE and affiliated to IKG PTU, PCTE offers a diverse range of programs spanning Engineering, Management, Pharmacy, Hotel Management, and more, all within a vibrant, multicultural campus.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Shield className="text-[#880000] w-5 h-5" />
                <span className="font-bold text-gray-800 text-sm">AICTE Approved</span>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap className="text-[#880000] w-5 h-5" />
                <span className="font-bold text-gray-800 text-sm">IKG PTU Affiliated</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <img
              src="/Diploma.jpg"
              alt="PCTE Campus"
              className="w-full h-auto rounded-lg shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#880000] rounded-lg -z-0 hidden md:block opacity-10"></div>
          </motion.div>
        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {coreValues.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`${value.color} p-10 rounded-xl text-white shadow-xl hover:-translate-y-2 transition-transform duration-500`}
            >
              <div className="mb-6 opacity-80">{value.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
              <p className="text-white/80 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quick Access Highlights */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-[#880000] text-2xl font-bold uppercase tracking-widest mb-4">
              Explore More About Us
            </h2>
            <div className="w-16 h-1 bg-gray-200 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="group p-6 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md hover:border-[#880000] transition-all flex justify-between items-center"
              >
                <span className="font-bold text-gray-800 group-hover:text-[#880000] transition-colors uppercase tracking-wider text-xs">
                  {item.title}
                </span>
                <ArrowRight size={16} className="text-gray-300 group-hover:text-[#880000] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </section>

        {/* Legacy Banner */}
        <section className="relative h-[250px] sm:h-[350px] md:h-[400px] rounded-3xl overflow-hidden mb-24 flex items-center justify-center">
          <img
            src="/complete_img.jfif"
            alt="Legacy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 text-center px-4 max-w-2xl">
            <h2 className="text-white text-3xl md:text-4xl font-bold mb-6">
              "Empowering Minds, Shaping Futures"
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              At PCTE, we don't just teach modules; we shape careers and perspectives through a culture of relentless pursuit of knowledge.
            </p>
          </div>
        </section>

      </main>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              Be a part of our legacy.
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              Start your journey at a place where your potential is recognized and nurtured.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              to="/admission/apply"
              className="px-10 py-4 bg-[#880000] text-white font-bold uppercase tracking-widest rounded shadow-lg hover:bg-black transition-colors"
            >
              Apply Now
            </Link>
            <Link
              to="/contact"
              className="px-10 py-4 bg-white text-secondary font-bold uppercase tracking-widest rounded border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
