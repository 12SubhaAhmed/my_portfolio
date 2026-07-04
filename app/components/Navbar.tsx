"use client";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6">

        <nav className="h-20 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            className="text-3xl font-bold tracking-tight font-serif"
          >
            <span className="text-white">S</span>
            <span className="text-[#FF4F9A]">S.</span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-10">

            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-[#A7A7B3] hover:text-white transition duration-300"
                >
                  {link.name}
                </a>
              </li>
            ))}

          </ul>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-6">
            <a
            href="/files/Resume_Subha_new.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#FF4F9A] rounded-xl w-30 py-3 text-center font-semibold text-white mt-2 hover:bg-pink-500 transition"
          >
            Resume
          </a>

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-3xl"
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>

        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden rounded-2xl bg-[#16141D] p-6 mt-2 border border-[#2B2B38]">

            <ul className="flex flex-col gap-5">

              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-[#A7A7B3] hover:text-[#FF4F9A]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              <a
            href="/files/Resume_Subha_new.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#FF4F9A] rounded-xl py-3 text-center font-semibold text-white mt-2 hover:bg-pink-500 transition"
          >
            Resume
          </a>
            </ul>
          </div>
        )}
        
      </div>
    </header>
  );
}