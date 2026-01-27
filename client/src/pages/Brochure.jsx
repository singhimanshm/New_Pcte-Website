import React from 'react';
import { FileText, Download } from 'lucide-react';

const Brochure = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">E-Brochure</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="flex items-center gap-4 mb-6">
                <FileText className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Download Our Brochure</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Download our comprehensive e-brochure to learn more about PCTE Group of Institutes, our programs, facilities, and admission process.
              </p>
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold uppercase hover:bg-red-800 transition-colors rounded-sm">
                <Download className="w-5 h-5" />
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Brochure;

