import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

import { ArrowRight, GraduationCap, Users, Trophy, Building2, BookOpen, Award, Globe } from 'lucide-react';

const Placeholder = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const pageTitle = pathSegments[pathSegments.length - 1]?.replace(/-/g, ' ') || 'Page';
  
  // Format title for display
  const formatTitle = (str) => {
    return str
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const displayTitle = formatTitle(pageTitle);
  
  // Generate breadcrumbs
  const breadcrumbs = (
    <>
      <Link to="/" className="hover:text-primary transition-colors">Home</Link>
      {pathSegments.map((segment, index) => {
        const path = '/' + pathSegments.slice(0, index + 1).join('/');
        const isLast = index === pathSegments.length - 1;
        return (
          <React.Fragment key={index}>
            <span>/</span>
            {isLast ? (
              <span className="text-white">{formatTitle(segment)}</span>
            ) : (
              <Link to={path} className="hover:text-primary transition-colors capitalize">
                {formatTitle(segment)}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </>
  );

  // Content sections based on page type
  const getPageContent = () => {
    const path = location.pathname.toLowerCase();
    
    if (path.includes('/about/')) {
      return {
        sections: [
          {
            title: "About This Section",
            content: `Welcome to the ${displayTitle} page. This section provides comprehensive information about our institution, its values, and commitment to excellence in education.`,
            icon: <Building2 className="w-8 h-8 text-primary" />
          },
          {
            title: "Our Mission",
            content: "We are dedicated to providing world-class education and fostering innovation, creativity, and leadership among our students. Our mission is to prepare students for success in their chosen fields.",
            icon: <Trophy className="w-8 h-8 text-primary" />
          },
          {
            title: "Why Choose Us",
            content: "With state-of-the-art facilities, experienced faculty, and strong industry connections, we ensure our students receive the best possible education and career opportunities.",
            icon: <Award className="w-8 h-8 text-primary" />
          }
        ]
      };
    } else if (path.includes('/courses/')) {
      return {
        sections: [
          {
            title: "Course Overview",
            content: `The ${displayTitle} program is designed to provide students with comprehensive knowledge and practical skills in their chosen field. Our curriculum is regularly updated to meet industry standards.`,
            icon: <BookOpen className="w-8 h-8 text-primary" />
          },
          {
            title: "Program Highlights",
            content: "Our programs feature hands-on learning, industry internships, expert faculty, modern laboratories, and excellent placement opportunities. Students gain real-world experience throughout their studies.",
            icon: <GraduationCap className="w-8 h-8 text-primary" />
          },
          {
            title: "Career Opportunities",
            content: "Graduates from this program have excellent career prospects in various industries. Our placement cell works tirelessly to connect students with top employers and ensure successful career launches.",
            icon: <Users className="w-8 h-8 text-primary" />
          }
        ]
      };
    } else if (path.includes('/admission/')) {
      return {
        sections: [
          {
            title: "Admission Process",
            content: "Our admission process is designed to be simple and transparent. We welcome applications from students who are passionate about learning and ready to embark on an exciting educational journey.",
            icon: <BookOpen className="w-8 h-8 text-primary" />
          },
          {
            title: "Eligibility Criteria",
            content: "Please check the specific eligibility requirements for your chosen program. We consider academic performance, entrance exam scores, and personal interviews in our selection process.",
            icon: <Award className="w-8 h-8 text-primary" />
          },
          {
            title: "How to Apply",
            content: "You can apply online through our portal, submit required documents, and track your application status. Our admission counselors are available to assist you throughout the process.",
            icon: <Users className="w-8 h-8 text-primary" />
          }
        ]
      };
    } else if (path.includes('/life') || path.includes('life-at-pcte')) {
      return {
        sections: [
          {
            title: "Campus Life",
            content: "Life at PCTE is vibrant and enriching. Students enjoy a perfect blend of academics, extracurricular activities, and personal development opportunities in a supportive community environment.",
            icon: <Users className="w-8 h-8 text-primary" />
          },
          {
            title: "Activities & Events",
            content: "Our campus hosts numerous events, competitions, workshops, and cultural programs throughout the year, providing students with opportunities to showcase their talents and learn new skills.",
            icon: <Trophy className="w-8 h-8 text-primary" />
          },
          {
            title: "Student Support",
            content: "We provide comprehensive support services including counseling, career guidance, health services, and academic assistance to ensure every student thrives during their time with us.",
            icon: <Award className="w-8 h-8 text-primary" />
          }
        ]
      };
    } else {
      return {
        sections: [
          {
            title: "Welcome",
            content: `Welcome to the ${displayTitle} page. This section provides important information and resources related to ${displayTitle.toLowerCase()}.`,
            icon: <Globe className="w-8 h-8 text-primary" />
          },
          {
            title: "Our Commitment",
            content: "We are committed to providing excellent service and support. Our team is dedicated to helping you find the information you need and addressing any questions or concerns you may have.",
            icon: <Trophy className="w-8 h-8 text-primary" />
          },
          {
            title: "Get in Touch",
            content: "If you need more information or have specific questions, please don't hesitate to contact us. We're here to help and look forward to hearing from you.",
            icon: <Users className="w-8 h-8 text-primary" />
          }
        ]
      };
    }
  };

  const content = getPageContent();

  return (
    <MainLayout>
      
      

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-secondary mb-4">{displayTitle}</h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            {/* Content Sections */}
            <div className="space-y-12">
              {content.sections.map((section, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="shrink-0">
                      {section.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-secondary mb-3">{section.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="mt-16 text-center">
              <div className="bg-primary/10 border-2 border-primary rounded-lg p-8">
                <h3 className="text-2xl font-bold text-secondary mb-4">Want to Know More?</h3>
                <p className="text-gray-600 mb-6">
                  For more detailed information about {displayTitle.toLowerCase()}, please contact our team or visit our campus.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold uppercase hover:bg-red-800 transition-colors rounded-sm"
                  >
                    Contact Us <ArrowRight size={16} />
                  </Link>
                  <Link 
                    to="/admission/apply" 
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-bold uppercase hover:bg-primary hover:text-white transition-colors rounded-sm"
                  >
                    Apply Now <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Placeholder;
