import React from "react";
import { motion } from "framer-motion";

const trustMembers = [
  {
    img: "https://pcte.edu.in/wp-content/uploads/2024/02/Dr.-K.N.S.-Kang.jpg",
    name: "Dr. K.N.S. Kang",
    role: "Chairman & Director General",
  },
  {
    img: "https://pcte.edu.in/wp-content/uploads/2024/02/Mr-Gurpreet-Singh-Gill.jpg",
    name: "Mr. Gurpreet Singh Gill",
    role: "Vice Chairman",
  },
  {
    img: "https://pcte.edu.in/wp-content/uploads/2024/02/Mrs-Harpreet-Kaur-Kang.jpg",
    name: "Mrs. Harpreet Kaur Kang",
    role: "General Secretary",
  },
  {
    img: "https://pcte.edu.in/wp-content/uploads/2024/02/Mrs-Jagdish-Kaur.jpg",
    name: "Mrs. Jagdish Kaur",
    role: "Treasurer",
  },
  {
    img: "https://pcte.edu.in/wp-content/uploads/2024/02/Mr-Gurnaaz-Singh-Kang.jpg",
    name: "Mr. Gurnaaz Singh Kang",
    role: "Executive Member",
  },
];

const TrustMembers = () => {
  return (
    <div className="bg-white">

      {/* ================= HERO HEADER ================= */}
      <section className="bg-neutral-900 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Trust Members
        </h1>
      </section>

      {/* ================= INTRO TEXT ================= */}
      <section className="py-16 px-4 text-center max-w-4xl mx-auto">
        <p className="text-gray-700 leading-relaxed text-lg">
          The PCTE Group of Institutes is guided by a visionary trust that
          believes in academic excellence, values, research and global outreach.
          Our trust members are experienced leaders and mentors who shape the
          strategic direction of the institute.
        </p>
      </section>

      {/* ================= TRUST MEMBER CARDS ================= */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {trustMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-[300px] object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-secondary">
                  {member.name}
                </h3>
                <p className="text-primary font-medium mt-2">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* ================= FOOTER SPACING ================= */}
      <section className="py-8"></section>

    </div>
  );
};

export default TrustMembers;
