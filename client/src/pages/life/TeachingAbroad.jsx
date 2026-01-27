import React from 'react';
import { Globe, GraduationCap, Plane } from 'lucide-react';

const TeachingAbroad = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Teaching Abroad – International Teaching Jobs</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <Plane className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Global Opportunities</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                PCTE provides opportunities for faculty and students to teach and work abroad. Our international teaching programs offer exposure to global education systems and teaching methodologies.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We collaborate with international institutions to facilitate teaching opportunities and cultural exchange programs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border-2 border-primary rounded-lg p-6">
                <Globe className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold text-secondary mb-2">International Experience</h3>
                <p className="text-gray-600">Teach at partner institutions worldwide</p>
              </div>
              <div className="bg-white border-2 border-primary rounded-lg p-6">
                <GraduationCap className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold text-secondary mb-2">Cultural Exchange</h3>
                <p className="text-gray-600">Experience diverse teaching environments</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TeachingAbroad;

