import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const Map = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-secondary mb-4">Location Map</h1>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <MapPin className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-secondary">Find Us</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                PCTE Group of Institutes is located on Ferozepur Road in Ludhiana, easily accessible by public and private transport.
              </p>
            </div>

            <div className="bg-white border-2 border-primary rounded-lg p-8">
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  title="PCTE Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.834936506468!2d75.7542959!3d30.8684068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a818c8e8556c3%3A0x10d8f9b354b1565d!2sPCTE%20Group%20of%20Institutes!5e0!3m2!1sen!2sin!4v1700000000000"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>


            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Map;

