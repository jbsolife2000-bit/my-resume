import React from "react";
import { motion } from "framer-motion";
import { resumeData } from "../data/resume";

const Experience: React.FC = () => {
  const experiences = resumeData?.experience || [
    {
      title: "Frontend Developer",
      company: "Tech Company",
      period: "2022 - Present",
      description: "Built responsive web applications with React and TypeScript",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="experience"
      className="py-20 px-6 bg-white dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            My professional journey and accomplishments
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 to-purple-500 transform -translate-x-1/2" />

          <motion.div
            variants={containerVariants as any}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {experiences.map((exp, index) => {
              const descriptions = Array.isArray(exp.description)
                ? exp.description
                : [exp.description || "No description provided"];

              return (
                <motion.div
                  key={`${exp.title}-${index}`}
                  variants={itemVariants as any}
                  className={`relative flex items-start ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-slate-950 transform -translate-x-1/2 z-10" />

                  <div
                    className={`ml-16 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className={index % 2 === 0 ? "md:text-right" : ""}>
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                            {exp.title}
                          </h3>
                          <p className="text-blue-600 dark:text-blue-400 font-semibold">
                            {exp.company}
                          </p>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-semibold rounded-full">
                          {exp.period}
                        </span>
                      </div>

                      <div className={index % 2 === 0 ? "md:text-right" : ""}>
                        <ul className="space-y-2">
                          {descriptions.map((desc, descIndex) => (
                            <li
                              key={descIndex}
                              className="text-slate-600 dark:text-slate-400 flex items-start"
                            >
                              <span className="mr-2">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
