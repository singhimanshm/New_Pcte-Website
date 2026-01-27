import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { COURSES_DATA } from "../constants/coursesData";

const Home = () => {
  const recruiters = [
    "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg",
  ];

  const heroSlides = [
    { image: "https://pcte.edu.in/wp-content/uploads/2025/03/Cover-4.2-New-Size-scaled.jpg" },
    { image: "https://pcte.edu.in/wp-content/uploads/2025/03/Cover-1.1-New-Size-scaled.jpg" },
    { image: "https://pcte.edu.in/wp-content/uploads/2025/03/Cover-3.2-New-Size-scaled.jpg" },
    { image: "https://pcte.edu.in/wp-content/uploads/2025/03/Cover-2.3-New-Size1-scaled.jpg" },
  ];

  // Flatten COURSES_DATA for the grid display
  const coursesList = Object.entries(COURSES_DATA).flatMap(([category, courses]) =>
    Object.entries(courses).map(([id, data]) => ({
      ...data,
      path: `/courses/${category}/${id}`
    }))
  );

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-[70vh] md:h-[600px] overflow-hidden">
        <Swiper
          modules={[Autoplay, Navigation]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          navigation
          className="h-full"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <img
                src={slide.image}
                alt="Hero"
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* RECRUITERS */}
      <section className="py-16 bg-white overflow-hidden border-t">
        <h3 className="text-center text-3xl font-bold text-secondary mb-10">
          Our Leading Partners
        </h3>
        <div className="flex w-[200%] animate-marquee">
          {[...recruiters, ...recruiters].map((logo, i) => (
            <div key={i} className="mx-10 w-32 h-20 flex items-center justify-center">
              <img src={logo} alt="Recruiter" className="object-contain h-full" />
            </div>
          ))}
        </div>
      </section>

      {/* COURSES SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h4 className="text-primary uppercase tracking-widest text-sm font-bold">
              Academic Programmes
            </h4>
            <h2 className="text-4xl font-bold text-secondary mt-2">
              Our Programmes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coursesList.map((course, index) => (
              <Link
                key={index}
                to={course.path}
                className="relative h-52 rounded-xl overflow-hidden shadow-md group block"
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=' + course.title; }}
                />

                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-all"></div>

                <div className="relative z-10 h-full flex flex-col justify-end p-5">
                  <h3 className="text-white text-base font-bold leading-snug mb-2">
                    {course.title}
                  </h3>
                  <div className="flex items-center text-red-500 text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ArrowRight size={14} className="ml-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white border-t">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <h2 className="text-4xl font-bold text-secondary mb-4">
              Admissions Open 2025–26
            </h2>
            <p className="text-gray-600 mb-6">
              Apply now and begin your global career at PCTE.
            </p>
            <Link
              to="/admission/apply"
              className="inline-block px-8 py-4 bg-red-700 text-white font-bold uppercase rounded-sm hover:bg-red-800 transition"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
