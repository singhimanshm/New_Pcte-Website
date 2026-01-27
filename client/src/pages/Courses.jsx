import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Courses = () => {
  const courseCategories = [
    {
      title: "Engineering",
      image: "/CSE-scaled.jpg",
      courses: [
        { name: "Computer Science Engineering", path: "/courses/engineering/cse" },
        { name: "AI & ML", path: "/courses/engineering/ai-ml" },
        { name: "Mechanical Engineering", path: "/courses/engineering/mechanical" },
        { name: "Civil Engineering", path: "/courses/engineering/civil" },
      ],
    },
    {
      title: "UG Courses",
      image: "/UG-courses.jpg",
      courses: [
        { name: "BCA", path: "/courses/ug/bca" },
        { name: "BBA", path: "/courses/ug/bba" },
        { name: "B.Com (Hons)", path: "/courses/ug/bcom" },
        { name: "B.Pharmacy", path: "/courses/ug/bpharm" },
        { name: "Fashion Design", path: "/courses/ug/fashion" },
        { name: "Medical Lab Sciences", path: "/courses/ug/mls" },
      ],
    },
    {
      title: "PG Courses",
      image: "/Pg-Courses.jpg",
      courses: [
        { name: "MBA", path: "/courses/pg/mba" },
        { name: "MBA – International Business", path: "/courses/pg/mba-ib" },
      ],
    },
    {
      title: "Diploma Courses",
      image: "/Diploma.jpg",
      courses: [{ name: "Diploma in Pharmacy", path: "/courses/diploma/pharmacy" }],
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative bg-gradient-to-r from-black to-gray-600 py-15">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Academic Programmes
          </motion.h1>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Explore career-focused undergraduate, postgraduate, and diploma programmes
            designed for global success.
          </p>
        </div>
      </section>

      {/* COURSES */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 space-y-16">

          {courseCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="grid md:grid-cols-2">
                
                {/* IMAGE */}
               <div className="relative h-56 md:h-[360px] overflow-hidden">
  <img
    src={category.image}
    alt={category.title}
    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
  />
  <div className="absolute inset-0 bg-black/40"></div>
  <div className="absolute bottom-6 left-6 text-white">
    <GraduationCap size={32} />
    <h2 className="text-2xl font-bold mt-2">{category.title}</h2>
  </div>
</div>


                {/* CONTENT */}
                <div className="p-10 grid gap-4">
                  {category.courses.map((course, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Link
                        to={course.path}
                        className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all bg-white group"
                      >
                        <span className="font-semibold text-gray-700 group-hover:text-primary">
                          {course.name}
                        </span>
                        <ArrowRight className="text-gray-400 group-hover:text-primary" />
                      </Link>
                    </motion.div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </section>
    </>
  );
};

export default Courses;
