// import React from "react";
// import { motion } from "framer-motion";
// import { Typewriter } from "react-simple-typewriter";
// import { FaGithub, FaLinkedin, FaTwitter, FaFileDownload } from "react-icons/fa";
// import { HiOutlineMail } from "react-icons/hi";
// import { FiCode, FiCpu, FiDatabase, FiLayers } from "react-icons/fi";
// import CircularText from "./CircularText";

// const HeroSection = () => {
//   const socialLinks = [
//     { icon: <FaGithub />, url: "https://github.com/taniatripty", color: "hover:text-gray-300", tooltip: "GitHub" },
//     { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/tania-tripty/", color: "hover:text-blue-400", tooltip: "LinkedIn" },
    
//     { icon: <HiOutlineMail />, url: "mailto:taniatripty381@gmail.com", color: "hover:text-red-400", tooltip: "Email" },
//   ];

//   const skills = [
//     { icon: <FiCode className="text-2xl" />, name: "Frontend" },
//     { icon: <FiDatabase className="text-2xl" />, name: "Backend" },
//     { icon: <FiCpu className="text-2xl" />, name: "DevOps" },
//     { icon: <FiLayers className="text-2xl" />, name: "Full Stack" },
//   ];

//   return (
//     <section id="home" className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
//       {/* Animated particles */}
//       {[...Array(20)].map((_, i) => (
//         <motion.div
//           key={i}
//           className="absolute rounded-full bg-cyan-400 opacity-10"
//           style={{
//             width: `${Math.random() * 6 + 2}px`,
//             height: `${Math.random() * 6 + 2}px`,
//             left: `${Math.random() * 100}%`,
//             top: `${Math.random() * 100}%`,
//           }}
//           animate={{
//             y: [0, Math.random() * 100 - 50],
//             x: [0, Math.random() * 40 - 20],
//             opacity: [0.1, 0.3, 0.1],
//           }}
//           transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
//         />
//       ))}

//       <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
//         {/* Left side - Content */}
//         <div className="text-center lg:text-left max-w-2xl">
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="text-2xl md:text-3xl font-semibold text-white mb-2"
//           >
//             Hi, I'm{" "}
//             <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent font-bold">
//               Tania Tripty
//             </span>
//           </motion.p>
          
//           {/* Designation */}
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="text-xl md:text-2xl font-medium text-gray-300 mb-6"
//           >
//             I am a{" "}
//             <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent font-semibold">
//               <Typewriter
//                 words={[
//                   "Frontend Developer",
//                   "Web Designer",
//                   "React Specialist",
//                   "Tech Enthusiast"
//                 ]}
//                 loop={0}
//                 cursor
//                 cursorStyle="|"
//                 typeSpeed={70}
//                 deleteSpeed={50}
//                 delaySpeed={2000}
//               />
//             </span>
//           </motion.p>

//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.4 }}
//             className="text-lg md:text-xl text-gray-300 mb-8"
//           >
//             A passionate frontend developer creating beautiful, responsive web experiences with modern technologies.
//           </motion.p>

//           {/* Action buttons */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.6 }}
//             className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8"
//           >
//             <motion.a
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               href="/resume.pdf"
//               download
//               className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-full shadow-lg hover:shadow-cyan-500/30 transition-all"
//             >
//               <FaFileDownload /> Download Resume
//             </motion.a>
//             <motion.a
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               href="#contact"
//               className="flex items-center gap-2 px-6 py-3 border border-cyan-400 text-cyan-400 font-medium rounded-full hover:bg-cyan-400 hover:bg-opacity-10 transition-all"
//             >
//               <HiOutlineMail /> Contact Me
//             </motion.a>
//           </motion.div>

//           {/* Social links */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.5, delay: 0.8 }}
//             className="flex justify-center lg:justify-start gap-6 text-2xl mb-8"
//           >
//             {socialLinks.map((link, i) => (
//               <motion.a
//                 key={i}
//                 href={link.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={`${link.color} transition-colors relative group`}
//                 whileHover={{ y: -3 }}
//                 aria-label={link.tooltip}
//               >
//                 {link.icon}
//                 <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-cyan-400 group-hover:w-3/4 group-hover:transition-all group-hover:duration-300"></span>
//               </motion.a>
//             ))}
//           </motion.div>

//           {/* Skills cards */}
         
//         </div>

//         {/* Right side - Circular text */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//           className="hidden lg:flex items-center justify-center relative w-96 h-96"
//         >
//           <CircularText
//             text="REACT*NEXT.JS*NODE.JS*EXPRESS*MONGODB*TAILWIND*"
//             spinDuration={20}
//             className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 font-bold"
//             radius={180}
//           />
          
//           {/* Center skill icons */}
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="grid grid-cols-2 gap-6">
//               {skills.map((skill, i) => (
//                 <motion.div
//                   key={i}
//                   className="flex flex-col items-center justify-center p-4 bg-gray-800 bg-opacity-70 rounded-full backdrop-blur-sm shadow-lg"
//                   whileHover={{ scale: 1.1 }}
//                 >
//                   {skill.icon}
//                   <span className="text-xs text-gray-300 mt-2">{skill.name}</span>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;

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

