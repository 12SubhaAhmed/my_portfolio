"use client";

import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 bg-[#0B0B0F] text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center gap-6">

            <h2 className="text-4xl md:text-5xl font-bold whitespace-nowrap">

              <span className="text-[#FF4F9A]">
                04.
              </span>{" "}

              Contact

            </h2>

            <div className="hidden md:block h-px w-full " />

          </div>
        </motion.div>

        {/* Contact Card */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto rounded-3xl border border-[#2B2B38] bg-[#16141D]/80 backdrop-blur-xl p-10"
        >
          <h2 className="text-5xl font-bold text-center mb-4">
            Let's Build Something
          </h2>

          <p className="text-center text-[#A7A7B3] mb-12 leading-8">
            I'm currently open to internships, freelance work and exciting
            opportunities. Whether you have a project idea or just want to say
            hello, I'd love to hear from you.
          </p>

          <form
            action="https://formsubmit.co/subhasajjad58@gmail.com"
            method="POST"
            className="space-y-6"
          >
            {/* Disable Captcha */}
            <input type="hidden" name="_captcha" value="false" />

            {/* Redirect After Submit */}
            <input
              type="hidden"
              name="_next"
              value="https://your-portfolio.vercel.app/"
            />

            {/* Name + Email */}

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="text-sm text-gray-300 mb-2 block">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="w-full rounded-xl border border-[#2B2B38] bg-[#0F0E14] px-5 py-4 outline-none focus:border-[#FF4F9A] transition"
                />

              </div>

              <div>

                <label className="text-sm text-gray-300 mb-2 block">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  className="w-full rounded-xl border border-[#2B2B38] bg-[#0F0E14] px-5 py-4 outline-none focus:border-[#FF4F9A] transition"
                />

              </div>

            </div>

            {/* Message */}

            <div>

              <label className="text-sm text-gray-300 mb-2 block">
                Message
              </label>

              <textarea
                rows={6}
                name="message"
                placeholder="How can I help you?"
                required
                className="w-full rounded-xl border border-[#2B2B38] bg-[#0F0E14] px-5 py-4 outline-none resize-none focus:border-[#FF4F9A] transition"
              />

            </div>

            {/* Button */}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#FF4F9A] py-4 font-semibold flex justify-center items-center gap-3 hover:bg-pink-500 transition duration-300 hover:scale-[1.02]"
            >
              <FaPaperPlane />

              Send Message
            </button>

          </form>

        </motion.div>

      </div>
    </section>
  );
}