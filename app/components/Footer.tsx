import { FaArrowUp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0F] py-8">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Subha Sajjad. All Rights Reserved.
        </p>

        <a
          href="#home"
          className="w-11 h-11 flex items-center justify-center rounded-full bg-pink-600 hover:bg-pink-700 transition-all duration-300 hover:-translate-y-1"
        >
          <FaArrowUp className="text-white" />
        </a>

      </div>
    </footer>
  );
}