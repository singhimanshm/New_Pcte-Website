import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";

/* ================= COURSE PLACEMENT CARD ================= */
const CoursePlacement = ({ title, bannerImg }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    viewport={{ once: true }}
    className="flex flex-col items-center mb-16 px-4"
  >
    <h3 className="text-lg md:text-xl font-bold text-[#8B0000] mb-5 text-center uppercase tracking-wide">
      {title}
    </h3>

    <div className="w-full max-w-5xl">
      <div className="relative overflow-hidden rounded-lg shadow-md group bg-white">
        <div className="aspect-[16/10]">
          <img
            src={bannerImg}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    </div>
  </motion.div>
);

/* ================= MAIN PAGE ================= */
const Placements = () => {
  const logos = [
    "https://pcte.edu.in/wp-content/uploads/2025/03/JWMARRIOT.jpeg",
    "https://pcte.edu.in/wp-content/uploads/2025/03/TAJ.jpeg",
    "https://pcte.edu.in/wp-content/uploads/2025/03/LALIT.jpeg",
    "https://pcte.edu.in/wp-content/uploads/2025/03/wipro.png",
    "https://pcte.edu.in/wp-content/uploads/2025/03/alembic-1.png",
    "https://pcte.edu.in/wp-content/uploads/2025/03/consern-1.png",
    "https://pcte.edu.in/wp-content/uploads/2025/03/amazon.png",
    "https://pcte.edu.in/wp-content/uploads/2025/03/capgemini.png",
    "https://pcte.edu.in/wp-content/uploads/2025/03/CISCO.png",
    "https://pcte.edu.in/wp-content/uploads/2025/03/Cognizant-scaled-1.jpg",
    "https://pcte.edu.in/wp-content/uploads/2025/03/google.png",
    "https://pcte.edu.in/wp-content/uploads/2025/03/IBM.png",
  ];

  return (
    <div className="bg-white font-sans">

      {/* ================= RECRUITERS ================= */}
      <section className="py-14">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-sm md:text-base font-bold text-gray-500 uppercase tracking-widest mb-10"
        >
          Our Leading Recruiters
        </motion.h2>

        <div className="max-w-6xl mx-auto px-4">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 1800, disableOnInteraction: false }}
            loop
            slidesPerView={2}
            spaceBetween={30}
            breakpoints={{
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
          >
            {logos.map((logo, idx) => (
              <SwiperSlide key={idx}>
                <div className="flex justify-center items-center">
                  <img
                    src={logo}
                    alt="Recruiter"
                    className="h-16 w-32 object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ================= STUDENT HIGHLIGHTS ================= */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-4">
          {[
            "https://pcte.edu.in/wp-content/uploads/2025/03/Paras.png",
            "https://pcte.edu.in/wp-content/uploads/2025/05/Piyush.png",
          ].map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="rounded-lg overflow-hidden shadow-md group bg-white"
            >
              <img
                src={img}
                alt="Student Placement"
                className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= COURSE PLACEMENTS ================= */}
      <section className="py-16">
        <CoursePlacement title="PCTE MBA PLACEMENTS" bannerImg="https://pcte.edu.in/wp-content/uploads/2025/05/MBA-1-1024x576.jpg" />
        <CoursePlacement title="PCTE HM PLACEMENTS" bannerImg="https://pcte.edu.in/wp-content/uploads/2025/05/Hm-1024x576.jpg" />
        <CoursePlacement title="PCTE BCOM PLACEMENTS" bannerImg="https://pcte.edu.in/wp-content/uploads/2025/05/B-Com-1024x576.jpg" />
        <CoursePlacement title="PCTE CSE / IT PLACEMENTS" bannerImg="https://pcte.edu.in/wp-content/uploads/2025/05/CSE-1024x576.jpg" />
        <CoursePlacement title="PCTE BTTM PLACEMENTS" bannerImg="https://pcte.edu.in/wp-content/uploads/2025/05/BTTM-1-1024x576.jpg" />
        <CoursePlacement title="PCTE FD PLACEMENTS" bannerImg="https://pcte.edu.in/wp-content/uploads/2025/05/FD-1024x576.jpg" />
        <CoursePlacement title="PCTE BJAMC PLACEMENTS" bannerImg="https://pcte.edu.in/wp-content/uploads/2025/05/BJAMC-1-1024x576.jpg" />
        <CoursePlacement title="PCTE B PHARMACY PLACEMENTS" bannerImg="https://pcte.edu.in/wp-content/uploads/2025/05/B-pharma-1024x576.jpg" />
      </section>

    </div>
  );
};

export default Placements;
