

import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin, FaFileDownload } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FiCode, FiDatabase, FiCpu, FiLayers } from "react-icons/fi";
import profile from '../../assets/tripty.jpeg'

const HeroSection = () => {
  const socialLinks = [
    { icon: <FaGithub />, url: "https://github.com/taniatripty", color: "hover:text-gray-300", tooltip: "GitHub" },
    { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/tania-tripty/", color: "hover:text-blue-400", tooltip: "LinkedIn" },
    { icon: <HiOutlineMail />, url: "mailto:taniatripty381@gmail.com", color: "hover:text-red-400", tooltip: "Email" },
  ];

  const skills = [
    { icon: <FiCode className="text-2xl" />, name: "Frontend" },
    { icon: <FiDatabase className="text-2xl" />, name: "Backend" },
    { icon: <FiCpu className="text-2xl" />, name: "DevOps" },
    { icon: <FiLayers className="text-2xl" />, name: "Full Stack" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 text-white"
    >
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
        
        {/* Left side - Text & Actions */}
        <div className="text-center lg:text-left max-w-xl">
          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mb-2"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Tania Tripty
            </span>
          </motion.h1>

          {/* Designation */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl font-semibold text-gray-300 mb-4"
          >
            <Typewriter
              words={[
                "Frontend Developer",
                "Web Designer",
                "Full Stack Developer",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </motion.h2>

          {/* Short intro */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-gray-300 mb-6"
          >
            Creating modern, responsive, and user-friendly web applications using the latest technologies.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4 mb-6"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-full shadow-lg hover:shadow-purple-400/30 transition-all"
            >
              <FaFileDownload /> Download Resume
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 border border-indigo-400 text-indigo-400 hover:text-white font-medium rounded-full hover:bg-indigo-400 hover:bg-opacity-10 transition-all"
            >
              <HiOutlineMail /> Contact Me
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex justify-center lg:justify-start gap-6 text-2xl"
          >
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link.color} transition-colors`}
                whileHover={{ y: -3 }}
                aria-label={link.tooltip}
              >
                {link.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right side - Professional Photo */}
         <motion.div
                 className="md:w-2/5 flex justify-center relative"
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.6, delay: 0.3 }}
               >
                 {/* Glow Frame */}
                 <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 blur-xl opacity-40 animate-pulse"></div>
       
                 {/* Image Card */}
                 <motion.div
                   whileHover={{ scale: 1.05 }}
                   transition={{ duration: 0.3 }}
                   className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-700"
                 >
                   <img
                     src={profile}
                     alt="Tania Tripty"
                     className="w-80 h-80 object-cover rounded-2xl"
                   />
                 </motion.div>
       
                 {/* Floating Shapes */}
                 <motion.div
                   className="absolute -top-5 -left-5 w-10 h-10 rounded-full bg-blue-500/40"
                   animate={{ y: [0, -10, 0] }}
                   transition={{ duration: 3, repeat: Infinity }}
                 />
                 <motion.div
                   className="absolute -bottom-5 -right-5 w-8 h-8 rounded-full bg-cyan-400/40"
                   animate={{ y: [0, 10, 0] }}
                   transition={{ duration: 4, repeat: Infinity }}
                 />
               </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

