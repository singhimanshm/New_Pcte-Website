import React from 'react';
import { Home, Shield, Users } from 'lucide-react';

const Hostels = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Hostels & Guest House</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <Home className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Comfortable Accommodation</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                PCTE provides well-furnished hostel facilities for both male and female students. Our hostels offer a safe, comfortable, and conducive environment for learning and personal growth.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We also have guest house facilities for visiting faculty, parents, and guests. All accommodations are equipped with modern amenities and round-the-clock security.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border-2 border-primary rounded-lg p-6">
                <Shield className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold text-secondary mb-2">Safe & Secure</h3>
                <p className="text-gray-600">24/7 security and surveillance for student safety</p>
              </div>
              <div className="bg-white border-2 border-primary rounded-lg p-6">
                <Users className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold text-secondary mb-2">Modern Amenities</h3>
                <p className="text-gray-600">Well-equipped rooms with all necessary facilities</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hostels;

