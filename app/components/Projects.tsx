'use client'
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "Business Nexus Website",
    image: "/images/bnexus.png",
    description:
      "A modern investment platform built with Next.js featuring responsive UI and authentication.",
    tech: ["Next.js", "Tailwind CSS"],
    github: "#",
    live: "https://nexus-fawn-pi.vercel.app/login",
  },

  {
    title: "AI Todo App",
    image: "/images/Todo.png",
    description:
      "AI-powered Todo application with authentication and modern dashboard interface.",
    tech: ["Next.js", "Tailwind CSS", "AI"],
    github: "#",
    live: "https://full-stack-todo-ai.vercel.app/",
  },

  {
    title: "Humanoid Robotics E-Book",
    image: "/images/ebook.png",
    description:
      "Interactive e-book with AI chatbot and responsive learning experience.",
    tech: ["Next.js", "AI", "Tailwind"],
    github: "#",
    live: "https://hackathon-2025-fawn.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 bg-[#0B0B0F] text-white"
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
                03.
              </span>{" "}

              Projects

            </h2>
          </div>

        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (

<motion.div
key={project.title}
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
viewport={{once:true}}
transition={{delay:index*0.15}}
className="group rounded-3xl overflow-hidden border border-[#2B2B38] bg-[#111118] hover:border-[#FF4F9A] transition-all duration-300 hover:-translate-y-3"
>

{/* Image */}

<div className="overflow-hidden">

<Image
src={project.image}
alt={project.title}
width={800}
height={500}
className="w-full h-64 object-cover transition duration-500 group-hover:scale-105"
/>

</div>

{/* Content */}

<div className="p-7">

<div className="flex justify-between items-start">

<h3 className="text-2xl font-bold">

{project.title}

</h3>

<div className="flex gap-4">
<a
href={project.live}
target="_blank"
className="text-gray-400 hover:text-[#FF4F9A] transition"
>

<FaExternalLinkAlt/>

</a>

</div>

</div>

<p className="text-[#A7A7B3] mt-5 leading-8">

{project.description}

</p>

<div className="h-px bg-[#2B2B38] my-7"/>

<div className="flex flex-wrap gap-3">

{project.tech.map((tech)=>(

<span
key={tech}
className="text-sm text-[#FF7EB6]"
>

{tech}

</span>

))}

</div>

</div>

</motion.div>

))}

        </div>

      </div>
    </section>
  );
}