import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Trophy, Award, Users, Globe, BookOpen } from 'lucide-react';

const About = () => {
  const breadcrumbs = (
    <>
      <Link to="/" className="hover:text-primary transition-colors">Home</Link>
      <span>/</span>
      <span className="text-white">About</span>
    </>
  );

  return (
    <>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-secondary mb-4">About PCTE</h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="space-y-12">
              <div className="bg-gray-50 rounded-lg p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Building2 className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">Our Institution</h3>
                    <p className="text-gray-600 leading-relaxed">
                      PCTE Group of Institutes is a premier educational institution in North India, committed to providing world-class education with a focus on practical skills and global exposure. Our campus is a melting pot of cultures with students from over 42 countries.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Trophy className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">Our Mission</h3>
                    <p className="text-gray-600 leading-relaxed">
                      We are dedicated to providing world-class education and fostering innovation, creativity, and leadership among our students. Our mission is to prepare students for success in their chosen fields through comprehensive academic programs and practical experience.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Award className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">Why Choose Us</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      With state-of-the-art facilities, experienced faculty, and strong industry connections, we ensure our students receive the best possible education and career opportunities.
                    </p>
                    <ul className="list-disc list-inside text-gray-600 space-y-2">
                      <li>Modern infrastructure and laboratories</li>
                      <li>Experienced and qualified faculty</li>
                      <li>Strong industry partnerships</li>
                      <li>Excellent placement record</li>
                      <li>International collaborations</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;

