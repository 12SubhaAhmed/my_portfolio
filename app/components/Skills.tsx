"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaWordpress,
  FaDatabase,
  FaPython,
  FaTools,
  FaLaptopCode,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Frontend",
    icon: <FaCode className="text-2xl text-[#FF4F9A]" />,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
    ],
  },

  {
    title: "WordPress",
    icon: <FaWordpress className="text-2xl text-[#FF4F9A]" />,
    skills: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "Custom Themes",
      "Plugins",
    ],
  },

  {
    title: "Programming",
    icon: <FaPython className="text-2xl text-[#FF4F9A]" />,
    skills: [
      "Python",
      "Streamlit",
      "OpenAI SDK",
      "Chainlit",
    ],
  },

  {
    title: "Database",
    icon: <FaDatabase className="text-2xl text-[#FF4F9A]" />,
    skills: [
      "MySQL",
      "Firebase",
      "Supabase",
    ],
  },

  {
    title: "Tools",
    icon: <FaTools className="text-2xl text-[#FF4F9A]" />,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Figma",
    ],
  },

  {
    title: "Currently Learning",
    icon: <FaLaptopCode className="text-2xl text-[#FF4F9A]" />,
    skills: [
      "AI Agents",
      "Machine Learning",
      "Prompt Engineering",
      "Automation",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 bg-[#0B0B0F] text-white"
    >
       {/* Background Glow */}
      <div className="absolute bottom-0 left-0 h-87.5 w-87.5 rounded-full bg-pink-400/10 blur-[160px]" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >

          <div className="flex items-center gap-6">

            <h2 className="text-4xl md:text-5xl font-bold whitespace-nowrap">

              <span className="text-[#FF4F9A]">
                02.
              </span>{" "}

              Skills

            </h2>
          </div>

        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {skillCategories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-3xl border border-[#2B2B38] bg-[#16141D]/80 backdrop-blur-xl p-8 hover:border-[#FF4F9A] transition-all duration-300 hover:-translate-y-2"
            >

              <div className="w-14 h-14 rounded-2xl bg-[#FF4F9A]/10 flex items-center justify-center mb-8">

                {category.icon}

              </div>

              <h3 className="text-3xl font-bold mb-6">

                {category.title}

              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill) => (

                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full border border-pink-500/20 bg-pink-500/10 text-[#FFB4D2] text-sm"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}