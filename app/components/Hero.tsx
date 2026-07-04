"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaChevronDown,
} from "react-icons/fa";

const roles = [
  "WordPress Developer",
  "Frontend Developer",
  "Next.js Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0B0B0F] text-white"
    >
      {/* Background Glow */}

      <div className="absolute -top-32 right-0 h-125 w-125 rounded-full bg-pink-500/20 blur-[180px]" />

      <div className="absolute bottom-0 left-0 h-87.5 w-87.5 rounded-full bg-pink-400/10 blur-[160px]" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          {/* Small Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-2 text-sm text-pink-400 mb-8">

             Hello, I'm

          </div>

          {/* Name */}

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">

            Subha{" "}

            <span className="text-[#FF4F9A]">
              Sajjad
            </span>

          </h1>

          {/* Rotating Role */}

          <div className="h-14 mt-6">

            <motion.h2
              key={roleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .4 }}
              className="text-2xl md:text-3xl font-semibold text-white"
            >
              {roles[roleIndex]}
            </motion.h2>

          </div>

          {/* Description */}

          <p className="mt-6 max-w-xl text-lg leading-9 text-gray-400">

            I build modern, responsive websites using WordPress,
            WooCommerce, Next.js and Tailwind CSS with clean UI,
            fast performance and user-friendly experiences.

          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#projects"
              className="flex items-center gap-2 rounded-xl bg-[#FF4F9A] px-7 py-4 font-semibold transition hover:bg-pink-500 shadow-lg shadow-pink-500/30"
            >
              View Projects

              <FaArrowRight size={18} />

            </a>

            <a
              href="#contact"
              className="rounded-xl border border-[#2B2B38] px-7 py-4 font-semibold hover:border-pink-500 hover:text-pink-400 transition"
            >
              Contact Me
            </a>

          </div>
                    {/* Social Icons */}

          <div className="flex items-center gap-5 mt-12">

            <Link
              href="https://github.com/YOUR_GITHUB_USERNAME"
              target="_blank"
              className="w-12 h-12 rounded-full border border-[#2B2B38] flex items-center justify-center hover:bg-[#FF4F9A] hover:border-[#FF4F9A] transition-all duration-300"
            >
              <FaGithub size={20} />
            </Link>

            <Link
              href="https://www.linkedin.com/in/subha-sajjad-63872a2ba"
              target="_blank"
              className="w-12 h-12 rounded-full border border-[#2B2B38] flex items-center justify-center hover:bg-[#FF4F9A] hover:border-[#FF4F9A] transition-all duration-300"
            >
              <FaLinkedin size={20} />
            </Link>

            <a
              href="mailto:subhasajjad58@gmail.com"
              className="w-12 h-12 rounded-full border border-[#2B2B38] flex items-center justify-center hover:bg-[#FF4F9A] hover:border-[#FF4F9A] transition-all duration-300"
            >
              <FaEnvelope size={20} />
            </a>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, scale: .8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .8, delay: .2 }}
          className="relative flex justify-center"
        >

          {/* Glow */}

          <div className="absolute w-105 h-105 rounded-full bg-[#FF4F9A]/20 blur-[120px]" />

          {/* Decorative Border */}

          <div className="absolute inset-0 rounded-2xl bg-linear-to-tr from-pink-500/20 to-purple-500/20 rotate-3 scale-75 blur-xl"></div>

          {/* Image Card */}

          <div className="relative backdrop-blur-xl rounded-4xl border border-[#2B2B38] p-3 shadow-2xl">

            <Image
              src="/images/myProfile.jpeg"
              alt="Subha Sajjad"
              width={400}
              height={400}
              priority
              className="rounded-[1.6rem] object-cover transition duration-500 hover:scale-[1.03]"
            />

          </div>

        </motion.div>

      </div>

      {/* Scroll Down */}

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <FaChevronDown
          size={34}
          className="text-[#A7A7B3]"
        />
      </motion.div>

    </section>
  );
}