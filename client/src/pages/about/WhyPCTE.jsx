import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Globe,
  Briefcase,
  Users,
  Building2,
  Star,
} from "lucide-react";

const whyStats = [
  {
    icon: Globe,
    value: "60+",
    label: "Countries Represented",
    color: "text-green-500",
  },
  {
    icon: Briefcase,
    value: "100%",
    label: "Placement Assistance",
    color: "text-blue-500",
  },
  {
    icon: Star,
    value: "25+",
    label: "Years of Excellence",
    color: "text-yellow-500",
  },
  {
    icon: Users,
    value: "10,000+",
    label: "Successful Alumni",
    color: "text-red-500",
  },
];

const WhyPCTE = () => {
  return (
    <div className="bg-white">

      {/* ================= HERO ================= */}
      <section className="bg-neutral-900 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Why PCTE?
        </h1>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <motion.img
            src="https://pcte.edu.in/wp-content/uploads/2023/03/why-pcte.jpg"
            alt="Why PCTE"
            className="rounded-xl shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          />

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-secondary mb-4">
              A Place Where Education Meets Excellence
            </h2>
            <p className="text-gray-600 leading-relaxed">
              PCTE Group of Institutes stands as a symbol of academic excellence,
              innovation, and global exposure. With a legacy of more than two
              decades, PCTE has consistently focused on delivering quality
              education aligned with industry needs.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Our holistic approach ensures students develop academically,
              professionally, and personally in a globally competitive
              environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            className="text-center text-3xl font-semibold text-secondary mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            PCTE at a Glance
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {whyStats.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -10 }}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-lg p-10 text-center"
                >
                  <Icon className={`w-12 h-12 mx-auto mb-6 ${item.color}`} />
                  <h3 className="text-3xl font-bold text-secondary mb-2">
                    {item.value}
                  </h3>
                  <p className="text-gray-500">{item.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-center text-3xl font-bold text-secondary mb-16">
            What Makes PCTE Different?
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: GraduationCap,
                title: "Academic Excellence",
                desc: "Industry-aligned curriculum delivered by highly qualified and experienced faculty.",
              },
              {
                icon: Building2,
                title: "World-Class Infrastructure",
                desc: "State-of-the-art labs, smart classrooms, libraries, and residential facilities.",
              },
              {
                icon: Briefcase,
                title: "Industry Exposure",
                desc: "Strong corporate connections, internships, industrial visits and live projects.",
              },
              {
                icon: Globe,
                title: "Global Exposure",
                desc: "International collaborations, exchange programs and multicultural campus.",
              },
              {
                icon: Users,
                title: "Student-Centric Culture",
                desc: "Mentorship, skill development, clubs, sports and cultural activities.",
              },
              {
                icon: Star,
                title: "Outstanding Placements",
                desc: "Consistent placement records with top recruiters across industries.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-xl p-8 shadow-md hover:shadow-xl transition"
                >
                  <Icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-secondary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CAMPUS LIFE ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-12">
            Life at PCTE
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              "https://pcte.edu.in/wp-content/uploads/2023/03/campus-life-1.jpg",
              "https://pcte.edu.in/wp-content/uploads/2023/03/campus-life-2.jpg",
              "https://pcte.edu.in/wp-content/uploads/2023/03/campus-life-3.jpg",
              "https://pcte.edu.in/wp-content/uploads/2023/03/campus-life-4.jpg",
            ].map((img, i) => (
              <motion.img
                key={i}
                src={img}
                alt="PCTE Campus Life"
                className="rounded-lg shadow-md hover:scale-105 transition-transform duration-500"
                whileHover={{ scale: 1.05 }}
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default WhyPCTE;
