import React from 'react';
import { Link } from 'react-router-dom';

import { Users, Trophy, Award, Calendar } from 'lucide-react';

const LifeAtPCTE = () => {
  const breadcrumbs = (
    <>
      <Link to="/" className="hover:text-primary transition-colors">Home</Link>
      <span>/</span>
      <span className="text-white">Life at PCTE</span>
    </>
  );

  return (
    <>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-secondary mb-4">Campus Life</h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="space-y-8 mb-12">
              <div className="bg-gray-50 rounded-lg p-8">
                <div className="flex items-start gap-4">
                  <Users className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">Vibrant Community</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Life at PCTE is vibrant and enriching. Students enjoy a perfect blend of academics, extracurricular activities, and personal development opportunities in a supportive community environment.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <div className="flex items-start gap-4">
                  <Trophy className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">Activities & Events</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Our campus hosts numerous events, competitions, workshops, and cultural programs throughout the year, providing students with opportunities to showcase their talents and learn new skills.
                    </p>
                    <Link
                      to="/life/debate"
                      className="text-primary font-semibold hover:underline"
                    >
                      Learn about our Debate Competition →
                    </Link>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <div className="flex items-start gap-4">
                  <Award className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">Student Support</h3>
                    <p className="text-gray-600 leading-relaxed">
                      We provide comprehensive support services including counseling, career guidance, health services, and academic assistance to ensure every student thrives during their time with us.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <div className="flex items-start gap-4">
                  <Calendar className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">Glorious Stars</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Celebrate the achievements of our outstanding students who have excelled in academics, sports, and extracurricular activities.
                    </p>
                    <Link
                      to="/life/stars"
                      className="text-primary font-semibold hover:underline"
                    >
                      Meet Our Stars →
                    </Link>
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

export default LifeAtPCTE;

