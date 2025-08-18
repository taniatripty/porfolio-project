

// import { motion } from "framer-motion";
// import CircularText from "../../components/HeroSection/CircularText";
// import { FiCode, FiCpu, FiDatabase, FiLayers } from "react-icons/fi";

// const skills = [
//   { icon: <FiCode className="text-2xl" />, name: "Frontend" },
//   { icon: <FiDatabase className="text-2xl" />, name: "Backend" },
//   { icon: <FiCpu className="text-2xl" />, name: "DevOps" },
//   { icon: <FiLayers className="text-2xl" />, name: "Full Stack" },
// ];

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="w-full min-h-screen flex flex-col items-center justify-center py-20  text-white px-6 md:px-12 lg:px-20"
//     >
//       {/* Section Title */}
//       <div className="flex flex-col items-center mb-16">
//         <motion.h1
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-4"
//         >
//           About Me
//         </motion.h1>
//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: "100%" }}
//           transition={{ duration: 0.8, delay: 0.3 }}
//           className="h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent w-full max-w-2xl"
//         />
//       </div>

//       {/* Content */}
//       <div className="flex flex-col lg:flex-row items-center justify-between gap-12 max-w-6xl">
//         {/* Left Side - Text */}
//         <motion.div
//           className="lg:w-2/3 flex flex-col space-y-6"
//           initial={{ opacity: 0, x: -50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6, delay: 0.4 }}
//         >
//           <p className="text-lg md:text-xl leading-relaxed text-gray-300">
//             I started my programming journey with curiosity and a passion for creating digital experiences. Over the past few years, I have immersed myself in web development, focusing on building responsive, intuitive, and visually appealing applications.
//           </p>

//           <p className="text-lg md:text-xl leading-relaxed text-gray-300">
//             I enjoy crafting interactive interfaces with React and Next.js, optimizing backend systems, and exploring emerging web technologies. Writing clean, maintainable, and scalable code is my priority.
//           </p>

//           <p className="text-lg md:text-xl leading-relaxed text-gray-300">
//             Outside of programming, I enjoy digital painting, exploring design trends, hiking, and staying active. These hobbies fuel my creativity and help me approach challenges with a fresh perspective.
//           </p>

//           {/* What I Do & Hobbies */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
//             <div>
//               <h3 className="text-xl font-semibold text-purple-400 mb-3">What I Do</h3>
//               <ul className="space-y-2 text-gray-300">
//                 <li className="flex items-start"><span className="text-purple-400 mr-2">▹</span>Web Application Development</li>
//                 <li className="flex items-start"><span className="text-purple-400 mr-2">▹</span>Responsive UI/UX Design</li>
//                 <li className="flex items-start"><span className="text-purple-400 mr-2">▹</span>Backend & API Integration</li>
//                 <li className="flex items-start"><span className="text-purple-400 mr-2">▹</span>Performance Optimization</li>
//               </ul>
//             </div>

//             <div>
//               <h3 className="text-xl font-semibold text-purple-400 mb-3">Interests & Hobbies</h3>
//               <ul className="space-y-2 text-gray-300">
//                 <li className="flex items-start"><span className="text-purple-400 mr-2">▹</span>Digital Painting & Illustration</li>
//                 <li className="flex items-start"><span className="text-purple-400 mr-2">▹</span>Hiking & Outdoor Activities</li>
//                 <li className="flex items-start"><span className="text-purple-400 mr-2">▹</span>Learning New Web Technologies</li>
//                 <li className="flex items-start"><span className="text-purple-400 mr-2">▹</span>UI/UX Exploration & Design Trends</li>
//               </ul>
//             </div>
//           </div>
//         </motion.div>

//         {/* Right Side - Circular Text & Skills */}
//         <motion.div
//           className="hidden lg:flex items-center justify-center relative w-80 h-80"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8, delay: 0.6 }}
//         >
//           <CircularText
//             text="REACT*NEXT.JS*NODE.JS*EXPRESS*MONGODB*TAILWIND*JAVASCRIPT*"
//             spinDuration={25}
//             className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 font-bold"
//             radius={140}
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

// export default About;

import { motion } from "framer-motion";
import CircularText from "../../components/HeroSection/CircularText";
import { FiCode, FiCpu, FiDatabase, FiLayers } from "react-icons/fi";

const skills = [
  { icon: <FiCode className="text-2xl" />, name: "Frontend" },
  { icon: <FiDatabase className="text-2xl" />, name: "Backend" },
  { icon: <FiCpu className="text-2xl" />, name: "DevOps" },
  { icon: <FiLayers className="text-2xl" />, name: "Full Stack" },
];

const About = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen flex flex-col items-center justify-center py-20 text-white px-6 md:px-12 lg:px-20"
    >
      {/* Section Title */}
      <div className="flex flex-col items-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-4"
        >
          About Me
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent w-full max-w-2xl"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 max-w-6xl">
        {/* Left Side - Text */}
        <motion.div
          className="lg:w-2/3 flex flex-col space-y-6 bg-gray-900/40 p-6 rounded-2xl shadow-lg backdrop-blur-sm"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-lg leading-relaxed text-gray-300">
            Passionate about <span className="text-purple-400 font-semibold">building web apps</span> that are{" "}
            <span className="text-indigo-400 font-semibold">responsive</span>,{" "}
            <span className="text-pink-400 font-semibold">intuitive</span>, and{" "}
            <span className="text-purple-300 font-semibold">scalable</span>.
          </p>

          <p className="text-lg leading-relaxed text-gray-300">
            Skilled in <span className="text-purple-400">React</span>,{" "}
            <span className="text-indigo-400">Next.js</span>, and{" "}
            <span className="text-pink-400">Node.js</span>. I enjoy writing{" "}
            <span className="text-purple-300 font-semibold">clean & maintainable code</span>.
          </p>

          <p className="text-lg leading-relaxed text-gray-300">
            Outside coding, I love <span className="text-indigo-400">digital painting</span>,{" "}
            <span className="text-pink-400">hiking</span>, and exploring{" "}
            <span className="text-purple-400">UI/UX trends</span>.
          </p>

          {/* What I Do & Hobbies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-gray-800/60 p-4 rounded-xl shadow-md hover:shadow-purple-500/20 transition-all">
              <h3 className="text-xl font-semibold text-purple-400 mb-3">What I Do</h3>
              <ul className="space-y-2 text-gray-300">
                <li>▹ Web Application Development</li>
                <li>▹ Responsive UI/UX Design</li>
                <li>▹ Backend & API Integration</li>
                <li>▹ Performance Optimization</li>
              </ul>
            </div>

            <div className="bg-gray-800/60 p-4 rounded-xl shadow-md hover:shadow-purple-500/20 transition-all">
              <h3 className="text-xl font-semibold text-purple-400 mb-3">Interests & Hobbies</h3>
              <ul className="space-y-2 text-gray-300">
                <li>▹ Digital Painting & Illustration</li>
                <li>▹ Hiking & Outdoor Activities</li>
                <li>▹ Learning New Web Technologies</li>
                <li>▹ UI/UX Exploration</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Circular Text & Skills */}
        <motion.div
          className="hidden lg:flex items-center justify-center relative w-80 h-80"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <CircularText
            text="REACT*NEXT.JS*NODE.JS*EXPRESS*MONGODB*TAILWIND*JAVASCRIPT*"
            spinDuration={25}
            className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 font-bold"
            radius={180}
          />

          {/* Center skill icons */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-6">
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center justify-center p-6 bg-gray-800 bg-opacity-70 rounded-xl backdrop-blur-sm shadow-lg border border-purple-500/30 hover:border-purple-400 transition-all"
                  whileHover={{ scale: 1 }}
                >
                  {skill.icon}
                  <span className="text-sm text-gray-300 mt-2">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
