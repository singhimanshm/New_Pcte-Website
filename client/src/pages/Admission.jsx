import React from 'react';
import { Link } from 'react-router-dom';

import { BookOpen, Award, Users, FileText, CreditCard, Gift } from 'lucide-react';

const Admission = () => {
  const breadcrumbs = (
    <>
      <Link to="/" className="hover:text-primary transition-colors">Home</Link>
      <span>/</span>
      <span className="text-white">Admission</span>
    </>
  );

  const admissionSteps = [
    { icon: <FileText className="w-6 h-6" />, title: "Fill Application Form", path: "/admission/apply" },
    { icon: <Award className="w-6 h-6" />, title: "Check Eligibility", path: "/admission" },
    { icon: <Users className="w-6 h-6" />, title: "Submit Documents", path: "/admission/apply" },
    { icon: <CreditCard className="w-6 h-6" />, title: "Pay Fees", path: "/admission/pay" },
  ];

  return (
    <>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-secondary mb-4">Admission Process</h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {admissionSteps.map((step, idx) => (
                <Link
                  key={idx}
                  to={step.path}
                  className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-all border border-gray-200 hover:border-primary group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            <div className="bg-primary/10 border-2 border-primary rounded-lg p-8 mb-8">
              <div className="flex items-start gap-4">
                <Gift className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-3">Scholarship Scheme</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    We offer various scholarship programs to support meritorious students. Check your eligibility and apply for scholarships to reduce your financial burden.
                  </p>
                  <Link
                    to="/admission/scholarship"
                    className="inline-block px-6 py-3 bg-primary text-white font-bold uppercase hover:bg-red-800 transition-colors rounded-sm"
                  >
                    Learn More About Scholarships
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-secondary mb-4">Eligibility Criteria</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Please check the specific eligibility requirements for your chosen program. We consider academic performance, entrance exam scores, and personal interviews in our selection process.
              </p>
              <p className="text-gray-600 leading-relaxed">
                For detailed information about eligibility criteria, required documents, and admission procedures, please contact our admission counselors or visit our campus.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Admission;

