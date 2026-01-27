import React from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Users,
  Star,
  Zap,
  Target,
  Award,
  Globe,
} from "lucide-react";

const eCellActivities = [
  {
    icon: Lightbulb,
    title: "Innovation Workshops",
    desc: "Hands-on sessions to build creative solutions and tech prototypes.",
    color: "text-purple-500",
  },
  {
    icon: Users,
    title: "Startup Mentorship",
    desc: "Mentorship from industry experts and successful alumni.",
    color: "text-blue-500",
  },
  {
    icon: Star,
    title: "Competitions & Challenges",
    desc: "Idea pitching and startup competitions with real rewards.",
    color: "text-yellow-500",
  },
  {
    icon: Zap,
    title: "Incubation Support",
    desc: "Guidance to transform ideas into scalable ventures.",
    color: "text-red-500",
  },
];

const ECell = () => (
  <div className="bg-white">

    {/* ================= HERO ================= */}
    <section className="bg-neutral-900 py-24 text-center">
      <h1 className="text-5xl font-bold text-white">E-Cell at PCTE</h1>
      <p className="text-gray-300 text-lg mt-2">
        Empowering Innovation, Entrepreneurship & Startup Culture
      </p>
    </section>

    {/* ================= ABOUT ================= */}
    <section className="py-20 px-6 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-secondary mb-4 text-center">
          What is E-Cell?
        </h2>
        <p className="text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
          The Entrepreneurship Cell (E-Cell) at PCTE is a dynamic platform that
          promotes innovation, startup mindset, and entrepreneurial skills
          among students. The E-Cell conducts workshops, mentorship programs,
          startup ideas pitching, innovation challenges, and industry
          collaborations to nurture future business leaders.
        </p>
      </motion.div>
    </section>

    {/* ================= ACTIVITIES GRID ================= */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-16">
        <h2 className="text-3xl font-bold text-secondary text-center mb-12">
          What We Do
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {eCellActivities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition-shadow duration-300"
              >
                <Icon className={`w-12 h-12 mx-auto mb-4 ${item.color}`} />
                <h3 className="text-xl font-semibold text-secondary mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>

    {/* ================= FEATURED IMAGE + CTA ================= */}
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-16 grid md:grid-cols-2 gap-12 items-center">
        <motion.img
          src="https://pcte.edu.in/wp-content/uploads/2023/03/e-cell-banner.jpg"
          alt="E-Cell Banner"
          className="rounded-xl shadow-lg w-full object-cover"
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
            Be a Part of the Startup Revolution
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Join the E-Cell community to build your entrepreneurial mindset,
            participate in events, get mentorship, and launch your own startup
            journey. Whether you have an idea or just curiosity, the E-Cell is
            your growth partner.
          </p>
          <a
            href="mailto:ecell@pcte.edu.in"
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-primary-dark transition"
          >
            Contact E-Cell
          </a>
        </motion.div>
      </div>
    </section>

    {/* ================= IMPACT HIGHLIGHTS ================= */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-16 text-center space-y-6">
        <motion.h2
          className="text-3xl font-bold text-secondary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Impact & Achievements
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-8">
          {[
            { label: "Workshops Organized", count: "50+" },
            { label: "Startup Mentorships", count: "200+" },
            { label: "Innovators Supported", count: "500+" },
            { label: "Industry Tie-ups", count: "30+" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white shadow-lg rounded-xl p-8"
            >
              <h3 className="text-3xl font-semibold text-secondary mb-1">
                {item.count}
              </h3>
              <p className="text-gray-600">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ================= IMAGE GALLERY ================= */}
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-16">
        <h2 className="text-3xl font-bold text-secondary text-center mb-10">
          Moments from E-Cell Events
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            "https://pcte.edu.in/wp-content/uploads/2023/03/e-cell-1.jpg",
            "https://pcte.edu.in/wp-content/uploads/2023/03/e-cell-2.jpg",
            "https://pcte.edu.in/wp-content/uploads/2023/03/e-cell-3.jpg",
            "https://pcte.edu.in/wp-content/uploads/2023/03/e-cell-4.jpg",
          ].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt="E-Cell Event"
              className="rounded-lg shadow-md hover:scale-105 transition-transform duration-500"
            />
          ))}
        </div>
      </div>
    </section>

  </div>
);

export default ECell;
