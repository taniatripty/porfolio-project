import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left: Logo or Name */}
        <div className="text-xl font-bold text-white">
          Tania Tripty
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-wrap gap-6 text-gray-300">
          <a href="#home" className="hover:text-white transition">Home</a>
           <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="#projects" className="hover:text-white transition">Projects</a>
         
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>

        {/* Right: Social Links */}
        <div className="flex gap-6 text-2xl">
          <a href="https://github.com/taniatripty" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/tania-tripty/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            <FaLinkedin />
          </a>
           <a href="mailto:taniatripty381@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            <FaEnvelope />
          </a>
          <a href="https://web.facebook.com/tania.tripty.5/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            <FaFacebook />
          </a>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Tania Tripty. All rights reserved.
      </div>
    </footer>
  );
}
