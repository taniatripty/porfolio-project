
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";
import Logo from "../Logo/Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
  { name:"home",to:'home'},
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900 bg-opacity-70 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
        
          <ScrollLink
            to="home"
            smooth={true}
            duration={500}
            offset={-70}
            className="cursor-pointer text-white text-2xl font-bold hover:text-cyan-400 transition-colors"
          >
           <Logo  initial="T" size={44} speed="5s"
           ></Logo>
           Tania Tripty
            
          </ScrollLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.to}
                to={link.to}
                smooth={true}
                duration={500}
                offset={-70}
                spy={true}
                activeClass="text-cyan-400 font-semibold"
                className="relative cursor-pointer px-2 py-1 text-white group hover:text-cyan-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 h-0.5 bg-cyan-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
              </ScrollLink>
            ))}

            {/* Download Resume Button */}
            <div className="relative border border-cyan-300 rounded-lg group ml-4">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity duration-200"></div>
              <a
                href="/resume.pdf"
                download
                className="relative px-4 py-2 bg-gray-900 rounded-lg flex items-center justify-center gap-2 text-white group-hover:text-cyan-300 transition-colors"
              >
                <span>Download Resume</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 group-hover:translate-y-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white text-2xl focus:outline-none hover:text-cyan-400 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 bg-opacity-95 backdrop-blur-lg">
          <div className="flex flex-col space-y-4 px-4 py-6">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.to}
                to={link.to}
                smooth={true}
                duration={500}
                offset={-70}
                spy={true}
                activeClass="text-cyan-400 font-semibold"
                className="relative cursor-pointer px-4 py-2 text-white group hover:text-cyan-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
                <span className="absolute left-4 bottom-1 h-0.5 bg-cyan-400 w-0 group-hover:w-[calc(100%-2rem)] transition-all duration-300 ease-out"></span>
              </ScrollLink>
            ))}

            {/* Download Resume Button for Mobile */}
            <div className="relative group mt-4">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity duration-200"></div>
              <a
                href="/resume.pdf"
                download
                className="relative px-4 py-3 bg-gray-800 rounded-lg flex items-center justify-center gap-2 text-white group-hover:text-cyan-300 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <span>Download Resume</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 group-hover:translate-y-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
