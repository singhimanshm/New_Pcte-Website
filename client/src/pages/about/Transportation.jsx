import React from 'react';
import { Bus, MapPin, Clock } from 'lucide-react';

const Transportation = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Transportation</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <Bus className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Campus Transportation</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                PCTE provides convenient and safe transportation facilities for students and staff. Our fleet of buses covers various routes across the city and nearby areas, ensuring easy access to the campus.
              </p>
              <p className="text-gray-600 leading-relaxed">
                All buses are well-maintained, equipped with safety features, and operated by experienced drivers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border-2 border-primary rounded-lg p-6 text-center">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-secondary mb-2">Multiple Routes</h3>
                <p className="text-gray-600 text-sm">Covering major areas of the city</p>
              </div>
              <div className="bg-white border-2 border-primary rounded-lg p-6 text-center">
                <Clock className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-secondary mb-2">Punctual Service</h3>
                <p className="text-gray-600 text-sm">Reliable and timely transportation</p>
              </div>
              <div className="bg-white border-2 border-primary rounded-lg p-6 text-center">
                <Bus className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-secondary mb-2">Safe & Comfortable</h3>
                <p className="text-gray-600 text-sm">Well-maintained fleet with safety features</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Transportation;

