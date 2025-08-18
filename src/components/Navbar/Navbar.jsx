
// import { useState } from "react";
// import { FaBars, FaTimes } from "react-icons/fa";
// import { Link as ScrollLink } from "react-scroll";
// import Logo from "../Logo/Logo";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   const navLinks = [
//   { name:"Home",to:'home'},
//     { name: "About", to: "about" },
//     { name: "Skills", to: "skills" },
//     { name: "Projects", to: "projects" },
//     { name: "Contact", to: "contact" },
//   ];

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900 bg-opacity-70 backdrop-blur-md shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
        
//           <ScrollLink
//             to="home"
//             smooth={true}
//             duration={500}
//             offset={-70}
//             className="cursor-pointer text-white text-2xl font-bold hover:text-cyan-400 transition-colors"
//           >
//            <Logo  initial="T" size={44} speed="5s"
//            ></Logo>
//            Tania Tripty
            
//           </ScrollLink>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-10">
//             {navLinks.map((link) => (
//               <ScrollLink
//                 key={link.to}
//                 to={link.to}
//                 smooth={true}
//                 duration={500}
//                 offset={-70}
//                 spy={true}
//                 activeClass="text-cyan-400 font-semibold"
//                 className="relative cursor-pointer px-2 py-1 text-white group hover:text-cyan-400 transition-colors duration-300"
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//                 <span className="absolute left-0 -bottom-1 h-0.5 bg-cyan-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
//               </ScrollLink>
//             ))}

//             {/* Download Resume Button */}
//             <div className="relative border border-cyan-300 rounded-lg group ml-4">
//               <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity duration-200"></div>
//               <a
//                 href="/resume.pdf"
//                 download
//                 className="relative px-4 py-2 bg-gray-900 rounded-lg flex items-center justify-center gap-2 text-white group-hover:text-cyan-300 transition-colors"
//               >
//                 <span>Download Resume</span>
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-5 w-5 group-hover:translate-y-0.5 transition-transform"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
//                   />
//                 </svg>
//               </a>
//             </div>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-white text-2xl focus:outline-none hover:text-cyan-400 transition-colors"
//               aria-label="Toggle menu"
//             >
//               {isOpen ? <FaTimes /> : <FaBars />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-gray-900 bg-opacity-95 backdrop-blur-lg">
//           <div className="flex flex-col space-y-4 px-4 py-6">
//             {navLinks.map((link) => (
//               <ScrollLink
//                 key={link.to}
//                 to={link.to}
//                 smooth={true}
//                 duration={500}
//                 offset={-70}
//                 spy={true}
//                 activeClass="text-cyan-400 font-semibold"
//                 className="relative cursor-pointer px-4 py-2 text-white group hover:text-cyan-400 transition-colors duration-300"
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//                 <span className="absolute left-4 bottom-1 h-0.5 bg-cyan-400 w-0 group-hover:w-[calc(100%-2rem)] transition-all duration-300 ease-out"></span>
//               </ScrollLink>
//             ))}

//             {/* Download Resume Button for Mobile */}
//             <div className="relative group mt-4">
//               <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity duration-200"></div>
//               <a
//                 href="/resume.pdf"
//                 download
//                 className="relative px-4 py-3 bg-gray-800 rounded-lg flex items-center justify-center gap-2 text-white group-hover:text-cyan-300 transition-colors"
//                 onClick={() => setIsOpen(false)}
//               >
//                 <span>Download Resume</span>
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-5 w-5 group-hover:translate-y-0.5 transition-transform"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
//                   />
//                 </svg>
//               </a>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }

// import { useState, useEffect } from "react";
// import { 
//   FaBars, 
//   FaTimes, 
//   FaDownload,
//   FaHome,
//   FaUserTie,
//   FaCode,
//   FaProjectDiagram,
//   FaEnvelope
// } from "react-icons/fa";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link as ScrollLink } from "react-scroll";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeLink, setActiveLink] = useState("home");
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const navLinks = [
//     { name: "Home", to: "home", icon: <FaHome /> },
//     { name: "About", to: "about", icon: <FaUserTie /> },
//     { name: "Skills", to: "skills", icon: <FaCode /> },
//     { name: "Projects", to: "projects", icon: <FaProjectDiagram /> },
//     { name: "Contact", to: "contact", icon: <FaEnvelope /> },
//   ];

//   const logoVariants = {
//     initial: { rotate: 0, scale: 1 },
//     animate: { 
//       rotate: [0, 15, -15, 0],
//       scale: [1, 1.1, 1],
//       transition: { 
//         duration: 1.5,
//         repeat: Infinity,
//         repeatType: "reverse"
//       } 
//     },
//     hover: { scale: 1.1, transition: { duration: 0.3 } }
//   };

//   const iconVariants = {
//     hover: { 
//       y: -3,
//       color: "#3b82f6",
//       transition: { 
//         type: "spring",
//         stiffness: 500,
//         damping: 10
//       }
//     },
//     tap: { scale: 0.9 }
//   };

//   return (
//     <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
//       isScrolled 
//         ? "bg-slate-900/95 backdrop-blur-lg shadow-lg border-b border-slate-800/50" 
//         : "bg-slate-900/80 backdrop-blur-md"
//     }`}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-20">
          
//           {/* Animated Logo */}
//           <ScrollLink
//             to="home"
//             smooth={true}
//             duration={500}
//             className="flex items-center space-x-3 cursor-pointer"
//             onClick={() => setActiveLink("home")}
//           >
//             <motion.div
//               className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg"
//               variants={logoVariants}
//               initial="initial"
//               animate="animate"
//               whileHover="hover"
//             >
//               <motion.span
//                 animate={{ 
//                   opacity: [0.8, 1, 0.8],
//                   transition: { duration: 2, repeat: Infinity }
//                 }}
//               >
//                 TT
//               </motion.span>
//             </motion.div>
//             <motion.span 
//               className="text-xl font-semibold text-white"
//               whileHover={{ color: "#3b82f6" }}
//               transition={{ duration: 0.3 }}
//             >
//               Tania Tripty
//             </motion.span>
//           </ScrollLink>

//           {/* Desktop Navigation with Animated Icons */}
//           <div className="hidden md:flex items-center space-x-6">
//             {navLinks.map((link) => (
//               <motion.div
//                 key={link.to}
//                 whileHover="hover"
//                 whileTap="tap"
//               >
//                 <ScrollLink
//                   to={link.to}
//                   smooth={true}
//                   duration={500}
//                   spy={true}
//                   activeClass="!text-blue-400"
//                   className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer ${
//                     activeLink === link.to 
//                       ? "text-blue-400" 
//                       : "text-slate-300 hover:text-blue-300"
//                   }`}
//                   onClick={() => setActiveLink(link.to)}
//                 >
//                   <motion.span
//                     variants={iconVariants}
//                     className="text-lg"
//                   >
//                     {link.icon}
//                   </motion.span>
//                   <motion.span
//                     className="text-sm font-medium"
//                     variants={{
//                       hover: { x: 3 }
//                     }}
//                   >
//                     {link.name}
//                   </motion.span>
//                   <motion.div
//                     className={`h-0.5 bg-blue-400 ${
//                       activeLink === link.to ? "w-full" : "w-0"
//                     }`}
//                     variants={{
//                       hover: { width: "100%" }
//                     }}
//                     transition={{ duration: 0.3 }}
//                   />
//                 </ScrollLink>
//               </motion.div>
//             ))}

//             {/* Animated Resume Button */}
//             <motion.div
//               whileHover={{ 
//                 scale: 1.05,
//                 boxShadow: "0 0 15px rgba(59, 130, 246, 0.5)"
//               }}
//               whileTap={{ scale: 0.95 }}
//               transition={{ type: "spring", stiffness: 400, damping: 10 }}
//             >
//               <a
//                 href="/resume.pdf"
//                 download
//                 className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg text-white text-sm font-medium"
//               >
//                 <motion.span
//                   animate={{
//                     y: [0, -2, 0],
//                     transition: { 
//                       duration: 2,
//                       repeat: Infinity
//                     }
//                   }}
//                 >
//                   <FaDownload />
//                 </motion.span>
//                 <span>Resume</span>
//               </a>
//             </motion.div>
//           </div>

//           {/* Mobile Menu Button */}
//           <motion.div 
//             className="md:hidden"
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//           >
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="p-2 text-slate-300 hover:text-blue-400 focus:outline-none"
//               aria-label="Toggle menu"
//             >
//               {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
//             </button>
//           </motion.div>
//         </div>
//       </div>

//       {/* Animated Mobile Menu */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ 
//               opacity: 1,
//               height: "auto",
//               transition: { duration: 0.3 }
//             }}
//             exit={{ 
//               opacity: 0,
//               height: 0,
//               transition: { duration: 0.2 }
//             }}
//             className="md:hidden bg-slate-900/95 backdrop-blur-lg overflow-hidden"
//           >
//             <div className="px-4 py-3 space-y-2">
//               {navLinks.map((link) => (
//                 <motion.div
//                   key={link.to}
//                   initial={{ x: 50, opacity: 0 }}
//                   animate={{ 
//                     x: 0,
//                     opacity: 1,
//                     transition: { 
//                       duration: 0.3,
//                       ease: "easeOut"
//                     }
//                   }}
//                 >
//                   <ScrollLink
//                     to={link.to}
//                     smooth={true}
//                     duration={500}
//                     spy={true}
//                     activeClass="!text-blue-400 bg-slate-800/50"
//                     className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
//                       activeLink === link.to
//                         ? "text-blue-400 bg-slate-800/50"
//                         : "text-slate-300 hover:text-blue-300 hover:bg-slate-800/30"
//                     }`}
//                     onClick={() => {
//                       setIsOpen(false);
//                       setActiveLink(link.to);
//                     }}
//                   >
//                     <motion.span
//                       whileHover={{ scale: 1.2 }}
//                       className="text-lg"
//                     >
//                       {link.icon}
//                     </motion.span>
//                     <span className="font-medium">{link.name}</span>
//                   </ScrollLink>
//                 </motion.div>
//               ))}

//               <motion.div
//                 initial={{ x: 50, opacity: 0 }}
//                 animate={{ 
//                   x: 0,
//                   opacity: 1,
//                   transition: { 
//                     duration: 0.3,
//                     delay: 0.1,
//                     ease: "easeOut"
//                   }
//                 }}
//               >
//                 <a
//                   href="/resume.pdf"
//                   download
//                   className="flex items-center justify-center gap-2 px-4 py-3 mt-2 bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg text-white font-medium"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   <FaDownload />
//                   <span>Download Resume</span>
//                 </a>
//               </motion.div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// };

// export default Navbar;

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
