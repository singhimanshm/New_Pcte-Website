import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactDetails = () => {
  return (
    <section className="bg-white">

      {/* Full-width Black Heading */}
      <div className="w-full bg-black py-15 text-white text-center mb-8">
        <h2 className="text-4xl font-bold mb-4">
          Contact Details
        </h2>
        <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
      </div>

      {/* Cards Container */}
      <div className="container mx-auto px-4 -mt-10 "> {/* <- negative margin to slightly overlap */}
        <div className="max-w-4xl mx-auto mb-8">

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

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

              <p className="text-gray-600 mb-1">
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
        </div>
      </div>
    </section>
  );
};

export default ContactDetails;
