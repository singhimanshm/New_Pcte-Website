import React from 'react';
import { Camera, Image } from 'lucide-react';

const PhotoTour = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Photo Tour</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="flex items-center gap-4 mb-6">
                <Camera className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Virtual Campus Tour</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Take a virtual tour of our campus through our photo gallery. Explore our classrooms, laboratories, libraries, hostels, and recreational facilities.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                    <Image className="w-8 h-8 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PhotoTour;

