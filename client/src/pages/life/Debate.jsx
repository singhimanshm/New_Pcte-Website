import React from 'react';
import { Mic, Users, Award } from 'lucide-react';

const Debate = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Dr. DR Singh Memorial British Parliamentary Debate</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <Mic className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Debate Competition</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Dr. DR Singh Memorial British Parliamentary Debate is an annual event that brings together talented debaters from across the country. This prestigious competition promotes critical thinking, public speaking, and intellectual discourse.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Students participate in rigorous debates following the British Parliamentary format, enhancing their communication and analytical skills.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border-2 border-primary rounded-lg p-6">
                <Users className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold text-secondary mb-2">National Participation</h3>
                <p className="text-gray-600">Teams from across India participate</p>
              </div>
              <div className="bg-white border-2 border-primary rounded-lg p-6">
                <Award className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold text-secondary mb-2">Prestigious Awards</h3>
                <p className="text-gray-600">Recognition for outstanding debaters</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Debate;

