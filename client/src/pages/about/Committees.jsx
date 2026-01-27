import React from 'react';
import { Users, Settings, Shield } from 'lucide-react';

const Committees = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Committees</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <Settings className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Institutional Committees</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                PCTE has various committees that oversee different aspects of institutional functioning, including academic affairs, student welfare, research, and administrative matters.
              </p>
              <p className="text-gray-600 leading-relaxed">
                These committees ensure smooth operations, maintain quality standards, and address the needs of all stakeholders.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Academic Committee", desc: "Oversees curriculum development and academic policies" },
                { title: "Student Welfare Committee", desc: "Addresses student concerns and welfare activities" },
                { title: "Research Committee", desc: "Promotes research activities and publications" },
                { title: "Disciplinary Committee", desc: "Maintains discipline and code of conduct" },
              ].map((item, idx) => (
                <div key={idx} className="bg-white border-2 border-primary rounded-lg p-6">
                  <Users className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-secondary mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Committees;

