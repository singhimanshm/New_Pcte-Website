import React from 'react';
import { Star, Award, Trophy } from 'lucide-react';

const Stars = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Glorious Stars at PCTE</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <Star className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Celebrating Excellence</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our students have achieved remarkable success in academics, sports, competitions, and various fields. We celebrate our glorious stars who have brought laurels to PCTE.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border-2 border-primary rounded-lg p-6 text-center">
                <Award className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-secondary mb-2">Academic Excellence</h3>
                <p className="text-gray-600 text-sm">Top performers in academics</p>
              </div>
              <div className="bg-white border-2 border-primary rounded-lg p-6 text-center">
                <Trophy className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-secondary mb-2">Sports Champions</h3>
                <p className="text-gray-600 text-sm">Winners in sports competitions</p>
              </div>
              <div className="bg-white border-2 border-primary rounded-lg p-6 text-center">
                <Star className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-secondary mb-2">Achievers</h3>
                <p className="text-gray-600 text-sm">Outstanding achievements</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Stars;

