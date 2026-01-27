import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section className="bg-white">

      {/* Full-width Heading Section */}
      <div className="w-full bg-black py-15 text-white text-center mb-8">
        <h2 className="text-4xl font-bold mb-4">
          Get in Touch
        </h2>
        <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
        <p className="mt-4 max-w-xl mx-auto text-gray-300">
          We’re here to help you with admissions, campus visits, and general inquiries.
        </p>
      </div>

      {/* Container for Cards and CTA */}
      <div className="container mx-auto px-4 py-16 " >
        <div className="max-w-5xl mx-auto mb-8">

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">

            {/* Phone */}
            <div className="group bg-white rounded-xl p-6
              border border-gray-200
              shadow-sm hover:shadow-lg
              transform hover:-translate-y-1
              transition-all duration-300
              cursor-pointer">

              <div className="w-14 h-14 flex items-center justify-center rounded-full
                bg-gray-100 text-primary mb-4
                group-hover:bg-primary group-hover:text-white
                transition-all duration-300">
                <Phone className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-secondary mb-2">
                Phone
              </h3>

              <p className="text-gray-600">
                0161 - 2888500
              </p>
            </div>

            {/* Email */}
            <div className="group bg-white rounded-xl p-6
              border border-gray-200
              shadow-sm hover:shadow-lg
              transform hover:-translate-y-1
              transition-all duration-300
              cursor-pointer">

              <div className="w-14 h-14 flex items-center justify-center rounded-full
                bg-gray-100 text-primary mb-4
                group-hover:bg-primary group-hover:text-white
                transition-all duration-300">
                <Mail className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-secondary mb-2">
                Email
              </h3>

              <p className="text-gray-600">
                <a
                  href="mailto:info@pcte.edu.in"
                  className="hover:text-primary transition underline-offset-4 hover:underline"
                >
                  info@pcte.edu.in
                </a>
              </p>
              <p className="text-gray-600">
                <a
                  href="mailto:admissions@pcte.edu.in"
                  className="hover:text-primary transition underline-offset-4 hover:underline"
                >
                  admissions@pcte.edu.in
                </a>
              </p>
            </div>

            {/* Campus 1 */}
            <div className="group bg-white rounded-xl p-6
              border border-gray-200
              shadow-sm hover:shadow-lg
              transform hover:-translate-y-1
              transition-all duration-300
              cursor-pointer">

              <div className="w-14 h-14 flex items-center justify-center rounded-full
                bg-gray-100 text-primary mb-4
                group-hover:bg-primary group-hover:text-white
                transition-all duration-300">
                <MapPin className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-secondary mb-2">
                Campus – 1
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Baddowal, Ferozepur Road,<br />
                Ludhiana – 142021, Punjab, India
              </p>
            </div>

            {/* Campus 2 */}
            <div className="group bg-white rounded-xl p-6
              border border-gray-200
              shadow-sm hover:shadow-lg
              transform hover:-translate-y-1
              transition-all duration-300
              cursor-pointer">

              <div className="w-14 h-14 flex items-center justify-center rounded-full
                bg-gray-100 text-primary mb-4
                group-hover:bg-primary group-hover:text-white
                transition-all duration-300">
                <MapPin className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-secondary mb-2">
                Campus – 2
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Near Baddowal Cantt,<br />
                Ferozepur Road, Ludhiana – 142021
              </p>
            </div>

          </div>

          {/* CTA */}
          <div className="bg-gray-50 border border-gray-200
            rounded-2xl p-10 shadow-md">

            <h3 className="text-3xl font-bold text-secondary mb-4">
              Visit Our Campus
            </h3>

            <p className="text-gray-600 leading-relaxed mb-6 max-w-xl">
              Experience our campus, meet faculty, explore facilities,
              and get personalized admission guidance.
            </p>

            <Link
              to="/contact/map"
              className="inline-flex items-center gap-2 px-8 py-4
                bg-primary text-white font-semibold
                rounded-full shadow-md
                hover:bg-primary/90
                transition-all duration-300"
            >
              View Location Map
              <MapPin className="w-5 h-5" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
