import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin, FaTwitter, FaFileDownload } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FiCode, FiCpu, FiDatabase, FiLayers } from "react-icons/fi";
import CircularText from "./CircularText";

const HeroSection = () => {
  const socialLinks = [
    { icon: <FaGithub />, url: "https://github.com/yourusername", color: "hover:text-gray-300", tooltip: "GitHub" },
    { icon: <FaLinkedin />, url: "https://linkedin.com/in/yourusername", color: "hover:text-blue-400", tooltip: "LinkedIn" },
    { icon: <FaTwitter />, url: "https://twitter.com/yourusername", color: "hover:text-cyan-400", tooltip: "Twitter" },
    { icon: <HiOutlineMail />, url: "mailto:your.email@example.com", color: "hover:text-red-400", tooltip: "Email" },
  ];

  const skills = [
    { icon: <FiCode className="text-2xl" />, name: "Frontend" },
    { icon: <FiDatabase className="text-2xl" />, name: "Backend" },
    { icon: <FiCpu className="text-2xl" />, name: "DevOps" },
    { icon: <FiLayers className="text-2xl" />, name: "Full Stack" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 relative overflow-hidden ">
      {/* Animated particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-cyan-400 opacity-10"
          style={{
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * 100 - 50],
            x: [0, Math.random() * 40 - 20],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        />
      ))}

      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
        {/* Left side - Content */}
        <div className="text-center lg:text-left max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-semibold text-white mb-2"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent font-bold">
              Tania Tripty
            </span>
          </motion.p>
          
          {/* Designation */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl font-medium text-gray-300 mb-6"
          >
            I am a{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent font-semibold">
              <Typewriter
                words={[
                  "Frontend Developer",
                  "Web Designer",
                  "React Specialist",
                  "Tech Enthusiast"
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 mb-8"
          >
            A passionate frontend developer creating beautiful, responsive web experiences with modern technologies.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-full shadow-lg hover:shadow-cyan-500/30 transition-all"
            >
              <FaFileDownload /> Download Resume
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 border border-cyan-400 text-cyan-400 font-medium rounded-full hover:bg-cyan-400 hover:bg-opacity-10 transition-all"
            >
              <HiOutlineMail /> Contact Me
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex justify-center lg:justify-start gap-6 text-2xl mb-8"
          >
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link.color} transition-colors relative group`}
                whileHover={{ y: -3 }}
                aria-label={link.tooltip}
              >
                {link.icon}
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-cyan-400 group-hover:w-3/4 group-hover:transition-all group-hover:duration-300"></span>
              </motion.a>
            ))}
          </motion.div>

          {/* Skills cards */}
         
        </div>

        {/* Right side - Circular text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:flex items-center justify-center relative w-96 h-96"
        >
          <CircularText
            text="REACT*NEXT.JS*TYPESCRIPT*TAILWIND*"
            spinDuration={20}
            className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 font-bold"
            radius={180}
          />
          
          {/* Center skill icons */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-6">
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center justify-center p-4 bg-gray-800 bg-opacity-70 rounded-full backdrop-blur-sm shadow-lg"
                  whileHover={{ scale: 1.1 }}
                >
                  {skill.icon}
                  <span className="text-xs text-gray-300 mt-2">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;