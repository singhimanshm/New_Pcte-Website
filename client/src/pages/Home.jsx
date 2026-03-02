import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { COURSES_DATA } from "../constants/coursesData";
import FeaturedAlumni from "../components/FeaturedAlumni";
import HelpSection from "../components/HelpSection";

import WhyChooseUs from "../components/WhyChooseUs";
import AdmissionsInquiry from "../components/AdmissionsInquiry";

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
    { desktop: "/Home/Cover-1.jpg", mobile: "/Home/Mobile-Cover-1.jpg" },
    { desktop: "/Home/Cover-2.jpg", mobile: "/Home/Mobile-Cover-2.jpg" },
    { desktop: "/Home/Cover-3.jpg", mobile: "/Home/Mobile-Cover-3.jpg" },
    { desktop: "/Home/Cover-4.jpg", mobile: "/Home/Mobile-Cover-4.jpg" },
  ];

  // Flatten COURSES_DATA for the grid display
  const coursesList = Object.entries(COURSES_DATA).flatMap(
    ([category, courses]) =>
      Object.entries(courses).map(([id, data]) => ({
        ...data,
        path: `/courses/${category}/${id}`,
      })),
  );

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          autoHeight={true}
          className="w-full"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="w-full relative">
                <picture className="w-full block">
                  <source media="(min-width: 1024px)" srcSet={slide.desktop} />
                  <img
                    src={slide.mobile}
                    alt={`Hero Slide ${index + 1}`}
                    loading="eager"
                    fetchpriority="high"
                    className="w-full h-auto block contrast-[1.02] brightness-[1.02]"
                  />
                </picture>
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* RECRUITERS */}
      <section className="py-10 bg-white overflow-hidden border-t">
        <h3 className="text-center text-xl font-bold text-secondary mb-8">
          Our Leading Partners
        </h3>
        <div className="flex w-[200%] animate-marquee">
          {[...recruiters, ...recruiters].map((logo, i) => (
            <div
              key={i}
              className="mx-10 w-32 h-20 flex items-center justify-center"
            >
              <img
                src={logo}
                alt="Recruiter"
                className="object-contain h-full"
              />
            </div>
          ))}
        </div>
      </section>

      {/* COURSES SECTION */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h4 className="text-primary uppercase tracking-widest text-sm font-bold">
              Academic Programmes
            </h4>
            <h2 className="text-4xl font-bold text-secondary mt-2">
              Our Programmes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coursesList.map((course, index) => (
              <Link
                key={index}
                to={course.path}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 group block hover:border-primary/30 transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/400x300?text=" +
                        course.title;
                    }}
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-secondary text-base font-bold leading-snug mb-3">
                    {course.title}
                  </h3>
                  <div className="flex items-center text-primary text-xs font-bold uppercase tracking-wider group-hover:text-red-600 transition-colors">
                    View Details{" "}
                    <ArrowRight
                      size={14}
                      className="ml-1 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-48 h-48 bg-primary/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-900/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
              Ready to Shape Your Future? <br />
              <span className="text-primary italic text-2xl md:text-3xl">
                Admissions 2025–26 Now Open
              </span>
            </h2>
            <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-xl mx-auto">
              Join a global community of innovators and leaders. Start your
              journey at PCTE and unlock endless possibilities for your career.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/admission/apply"
                className="group relative inline-flex items-center justify-center px-8 py-3 bg-primary text-white font-bold uppercase text-sm tracking-wider rounded-full hover:bg-white hover:text-secondary transition-all duration-300 shadow-lg"
              >
                Apply Now
                <ArrowRight
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                  size={18}
                />
              </Link>
              <Link
                to="/admission"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white/30 text-white font-bold uppercase text-sm tracking-wider rounded-full hover:bg-white/10 transition-all duration-300"
              >
                Admission Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSIONS INQUIRY */}
      <AdmissionsInquiry />

      {/* WHY CHOOSE US */}
      <WhyChooseUs />

      {/* HELP SECTION */}
      <HelpSection />

      {/* FEATURED ALUMNI */}
      <FeaturedAlumni />
    </>
  );
};

export default Home;
