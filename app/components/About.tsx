"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 bg-[#0B0B0F] text-white overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute -left-32 top-40 h-72 w-72 rounded-full bg-pink-500/10 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
        >

          {/* Heading */}

          <h2 className="text-4xl md:text-5xl font-bold mb-20">

            <span className="text-[#FF4F9A] mr-3">
              01.
            </span>

            About Me

          </h2>

          <div className="grid lg:grid-cols-2 gap-20">

            {/* LEFT */}

            <div>

              <p className="text-lg text-[#A7A7B3] leading-9 mb-8">

                I'm <span className="text-white font-semibold">Subha Sajjad</span>,
                a passionate WordPress and Frontend Developer currently learning
                modern web technologies through the Governor Sindh IT Initiative.

                I enjoy building responsive websites, WooCommerce stores,
                and modern web applications using Next.js, Tailwind CSS,
                TypeScript and JavaScript.

              </p>

              <p className="text-lg text-[#A7A7B3] leading-9">

                My goal is to become a professional Full Stack Developer
                while continuously improving my skills through real-world
                projects.

                I enjoy learning new technologies,
                solving problems, and creating clean,
                user-friendly digital experiences that make an impact.

              </p>

            </div>

            {/* RIGHT */}

            <div className="space-y-8">

              {/* Education */}

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative overflow-hidden rounded-2xl border border-[#2B2B38] bg-[#16141D]/80 backdrop-blur-xl p-7 hover:border-[#FF4F9A] transition-all duration-300"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-[#FF4F9A]" />

                <h3 className="text-2xl font-bold">
                  Governor Sindh IT Initiative
                </h3>

                <p className="mt-2 text-[#A7A7B3]">
                  Certified Cloud Applied AI Engineer
                </p>

                <p className="mt-3 text-sm font-medium text-[#FF4F9A]">
                  2024 — Present
                </p>
              </motion.div>

              {/* University */}

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative overflow-hidden rounded-2xl border border-[#2B2B38] bg-[#16141D]/80 backdrop-blur-xl p-7 hover:border-[#FF4F9A] transition-all duration-300"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-[#FF4F9A]" />

                <h3 className="text-2xl font-bold">
                  Bachelor of Business Administration
                </h3>

                <p className="mt-2 text-[#A7A7B3]">
                  Jinnah University For Women
                </p>

                <p className="mt-3 text-sm font-medium text-[#FF4F9A]">
                  2024 — Present
                </p>
              </motion.div>

              {/* Current Focus */}

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative overflow-hidden rounded-2xl border border-[#2B2B38] bg-[#16141D]/80 backdrop-blur-xl p-7 hover:border-[#FF4F9A] transition-all duration-300"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-[#FF4F9A]" />

                <h3 className="text-2xl font-bold mb-5">
                  Current Focus
                </h3>

                <div className="flex flex-wrap gap-3">

                  {[
                    "WordPress",
                    "WooCommerce",
                    "Next.js",
                    "Tailwind CSS",
                    "TypeScript",
                    "Python",
                    "AI Applications",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-2 text-sm text-pink-300"
                    >
                      {skill}
                    </span>
                  ))}

                </div>
              </motion.div>
              </div>
            </div>
          </motion.div>
          </div>
          
    </section>
  );
}