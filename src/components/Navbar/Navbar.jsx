
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";
import Logo from "../Logo/Logo";
import { Home, User, Wrench, FolderKanban, Mail } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "home", icon: <Home className="w-4 h-4" /> },
    { name: "About", to: "about", icon: <User className="w-4 h-4" /> },
    { name: "Skills", to: "skills", icon: <Wrench className="w-4 h-4" /> },
    { name: "Projects", to: "projects", icon: <FolderKanban className="w-4 h-4" /> },
    { name: "Contact", to: "contact", icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        {/* Logo */}
        <ScrollLink
          to="home"
          smooth={true}
          duration={500}
          offset={-70}
          className="flex items-center gap-2 cursor-pointer text-indigo-400 font-bold text-2xl tracking-tight hover:text-indigo-300 transition"
        >
          <Logo initial="T" size={44} speed="5s" />
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Tania Tripty
          </span>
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
              activeClass="text-indigo-400"
              className="relative flex items-center gap-2 px-2 py-2 text-gray-200 hover:text-indigo-300 font-medium transition group"
            >
              {link.icon}
              {link.name}
              <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
            </ScrollLink>
          ))}

          {/* Resume Button */}
          <a
            href="/resume.pdf"
            download
            className="relative px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:shadow-lg hover:shadow-purple-400/30 transition"
          >
            Download Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-200 text-2xl hover:text-indigo-400 transition"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-800">
          <div className="flex flex-col space-y-4 px-6 py-6">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.to}
                to={link.to}
                smooth={true}
                duration={500}
                offset={-70}
                spy={true}
                activeClass="text-indigo-400"
                className="relative flex items-center gap-2 px-2 py-2 text-gray-200 hover:text-indigo-300 font-medium transition group"
                onClick={() => setIsOpen(false)}
              >
                {link.icon}
                {link.name}
                <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
              </ScrollLink>
            ))}

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              className="mt-4 relative px-5 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:shadow-lg hover:shadow-purple-400/30 transition"
              onClick={() => setIsOpen(false)}
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
