import React from 'react';
import MainLayout from '../layouts/MainLayout';
import { ArrowRight, GraduationCap, Users, Trophy, Building2 } from 'lucide-react';

const Home = () => {
  const recruiters = [
    "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg",
    "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png",
    "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/archive/5/51/20130920095459%21IBM_logo.svg"
  ];

  return (
    <MainLayout>
      {/* Hero Section - Carousel Simulation */}
      <section className="relative min-h-[500px] md:h-[600px] bg-gray-900 overflow-hidden">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" 
          alt="University Campus" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="container mx-auto px-4 relative z-20 h-full flex flex-col justify-center text-white">
          <div className="max-w-3xl animate-slide-down pt-20 md:pt-0">
            <span className="inline-block py-1 px-3 bg-primary text-white text-xs font-bold uppercase tracking-widest mb-4 rounded-sm">
              Welcome to PCTE
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 font-heading">
              Shaping Future Leaders <br/> Since 1999
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              Awarded as the Best College in Punjab. We focus on practical learning, global exposure, and holistic development of our students.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-primary text-white font-bold uppercase tracking-wider hover:bg-red-700 transition-colors rounded-sm shadow-lg flex items-center gap-2 group">
                Apply Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white text-gray-900 font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors rounded-sm shadow-lg">
                Explore Courses
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-red-800/50">
            <div className="p-4">
              <GraduationCap size={40} className="mx-auto mb-4 text-accent" />
              <div className="text-4xl font-bold mb-2">20,000+</div>
              <div className="text-sm uppercase tracking-wider font-medium opacity-80">Alumni</div>
            </div>
            <div className="p-4">
              <Users size={40} className="mx-auto mb-4 text-accent" />
              <div className="text-4xl font-bold mb-2">42+</div>
              <div className="text-sm uppercase tracking-wider font-medium opacity-80">Countries</div>
            </div>
            <div className="p-4">
              <Building2 size={40} className="mx-auto mb-4 text-accent" />
              <div className="text-4xl font-bold mb-2">1,000+</div>
              <div className="text-sm uppercase tracking-wider font-medium opacity-80">Recruiters</div>
            </div>
            <div className="p-4">
              <Trophy size={40} className="mx-auto mb-4 text-accent" />
              <div className="text-4xl font-bold mb-2">Top 10</div>
              <div className="text-sm uppercase tracking-wider font-medium opacity-80">in India</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2 relative">
               <div className="absolute -top-4 -left-4 w-24 h-24 bg-gray-100 -z-10 rounded-full"></div>
               <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 -z-10 rounded-full"></div>
               <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
                alt="Students" 
                className="w-full rounded-lg shadow-xl"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h4 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">About Us</h4>
              <h2 className="text-4xl font-bold text-secondary mb-6 leading-tight">Empowering Students to <span className="text-primary">Achieve Greatness</span></h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                PCTE Group of Institutes is a premier educational institution in North India. We are committed to providing world-class education with a focus on practical skills and global exposure. Our campus is a melting pot of cultures with students from over 42 countries.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                With state-of-the-art infrastructure, experienced faculty, and strong industry connect, we ensure our students are ready to face the challenges of the corporate world.
              </p>
              <button className="px-6 py-3 border-2 border-secondary text-secondary font-bold uppercase hover:bg-secondary hover:text-white transition-all rounded-sm">
                Read More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h4 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">Academic Programmes</h4>
            <h2 className="text-4xl font-bold text-secondary">Our Popular Courses</h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Computer Science Engineering", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop", desc: "Cutting-edge curriculum in AI, ML, and Cloud Computing." },
              { title: "MBA International Business", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop", desc: "Global exposure with international exchange programs." },
              { title: "Pharmacy", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2069&auto=format&fit=crop", desc: "State-of-the-art labs and research facilities." },
              { title: "Fashion Design", image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?q=80&w=2059&auto=format&fit=crop", desc: "Unleash your creativity with practical design workshops." },
              { title: "Journalism & Mass Comm", image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop", desc: "Media labs and studio experience for aspiring journalists." },
              { title: "Hotel Management", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop", desc: "Training in top-tier hospitality management practices." }
            ].map((course, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-90 transition-opacity flex items-center justify-center">
                    <button className="text-white border border-white px-4 py-2 uppercase text-xs font-bold hover:bg-white hover:text-primary transition-colors">View Details</button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{course.desc}</p>
                  <a href="#" className="text-primary text-sm font-bold uppercase flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-secondary text-white font-bold uppercase tracking-wider hover:bg-primary transition-colors rounded-sm shadow-md">
              View All Courses
            </button>
          </div>
        </div>
      </section>

      {/* Recruiters Section with Marquee Animation */}
      <section className="py-16 bg-white border-t border-gray-100 overflow-hidden">
        <div className="container mx-auto px-4 text-center mb-10">
          <h4 className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-2">Our Top Recruiters</h4>
          <h3 className="text-3xl font-bold text-secondary">Placement Partners</h3>
        </div>
        
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-scroll w-[400%] md:w-[200%]">
            {/* First Set of Logos */}
            <div className="flex w-1/2 justify-around items-center gap-4 md:gap-12 px-4 md:px-12">
              {recruiters.map((logo, index) => (
                <div key={`logo-1-${index}`} className="flex items-center justify-center w-24 md:w-32 h-16 md:h-20 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <img src={logo} alt={`Recruiter ${index}`} className="max-w-full max-h-full object-contain" />
                </div>
              ))}
            </div>
            {/* Duplicate Set for Seamless Loop */}
            <div className="flex w-1/2 justify-around items-center gap-4 md:gap-12 px-4 md:px-12">
              {recruiters.map((logo, index) => (
                <div key={`logo-2-${index}`} className="flex items-center justify-center w-24 md:w-32 h-16 md:h-20 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <img src={logo} alt={`Recruiter ${index}`} className="max-w-full max-h-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
