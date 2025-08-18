// // Projects.jsx
// import React from "react";
// import Slider from "react-slick";
// import { motion } from "framer-motion";
// import { Link } from "react-router";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// import projectsData from "./project";

// const sliderSettings = {
//   dots: true,
//   infinite: true,
//   speed: 500,
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   arrows: true,
//   adaptiveHeight: true,
//   autoplay: true,
//   autoplaySpeed: 3000,
//   pauseOnHover: true,
// };

// const Projects = () => {
//   return (
//     <section id="projects" className="w-full py-16 px-4 md:px-8 min-h-screen flex flex-col items-center ">
//       {/* Heading */}
//       <div className="flex flex-col items-center mb-10 text-center">
//         <motion.h1
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-4"
//         >
//           My Projects
//         </motion.h1>
//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: "100%" }}
//           transition={{ duration: 0.8, delay: 0.3 }}
//           className="h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-full max-w-xl"
//         />
//       </div>

//       {/* Projects List */}
//       <div className="max-w-7xl w-full flex flex-col gap-16">
//         {projectsData.map((project) => (
//           <div
//             key={project.id}
//             className="flex flex-col md:flex-row gap-6 md:gap-10 items-center rounded-lg p-4 md:p-6 shadow-lg bg-gray-800"
//           >
//             {/* Left: Slider */}
//             <div className="md:w-1/2 w-full rounded-lg overflow-hidden shadow-lg border border-cyan-400">
//               <Slider {...sliderSettings}>
//                 {project.screenshots.map((src, idx) => (
//                   <div key={idx} className="w-full">
//                     <img
//                       src={src}
//                       alt={`${project.title} screenshot ${idx + 1}`}
//                       className="w-full  object-contain bg-black"
//                     />
//                   </div>
//                 ))}
//               </Slider>
//             </div>

//             {/* Right: Info */}
//             <div className="md:w-1/2 w-full text-white flex flex-col gap-3 sm:gap-4">
//               <h3 className="text-2xl sm:text-3xl font-semibold">{project.title}</h3>
//               <p className="text-base sm:text-lg text-gray-300">{project.shortDescription}</p>

//               {/* Features */}
//               <div>
//                 <h4 className="font-semibold underline mb-1">Features:</h4>
//                 <ul className="list-disc list-inside space-y-1 text-sm sm:text-base">
//                   {project.features.map((feature, i) => (
//                     <li key={i}>{feature}</li>
//                   ))}
//                 </ul>
//               </div>

//               {/* Technologies */}
//               <div>
//                 <h4 className="font-semibold underline mb-1">Technologies:</h4>
//                 <div className="flex flex-wrap gap-2 sm:gap-3">
//                   {project.technologies.map((tech, i) => (
//                     <span
//                       key={i}
//                       className="bg-cyan-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm"
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Buttons */}
//               <div className="flex flex-wrap gap-4 mt-4">
//                 <a
//                   href={project.liveDemo}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm sm:text-base transition"
//                 >
//                   Live Demo
//                 </a>
//                 <a
//                   href={project.github}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="px-3 sm:px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm sm:text-base transition"
//                 >
//                   GitHub
//                 </a>
//                 <Link
//                   to={`/projects/${project.id}`}
//                   className="px-3 sm:px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-sm sm:text-base transition"
//                 >
//                   Details
//                 </Link>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;

// Projects.jsx
import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { Link } from "react-router";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import projectsData from "./project";

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  adaptiveHeight: true,
  autoplay: true,
  autoplaySpeed: 3500,
  pauseOnHover: true,
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 px-6 md:px-12 min-h-screen flex flex-col items-center 
                 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      {/* Heading */}
      <div className="flex flex-col items-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-4"
        >
         My Projects
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent w-full max-w-2xl"
        />
      </div>


      {/* Projects List */}
      <div className="max-w-7xl w-full flex flex-col gap-20">
        {projectsData.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-8 md:gap-12 items-center rounded-2xl 
                       p-6 md:p-10 shadow-xl bg-slate-900/70 backdrop-blur-md 
                       border border-slate-700 hover:border-blue-500 
                       hover:shadow-blue-500/30 transition-all duration-300"
          >
            {/* Left: Slider */}
            <div className="md:w-1/2 w-full rounded-xl overflow-hidden shadow-lg relative group">
              <Slider {...sliderSettings}>
                {project.screenshots.map((src, idx) => (
                  <div key={idx} className="w-full">
                    <img
                      src={src}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      className="w-full h-[300px] sm:h-[380px] object-cover 
                                 transform group-hover:scale-105 transition duration-500"
                    />
                  </div>
                ))}
              </Slider>
            </div>

            {/* Right: Info */}
            <div className="md:w-1/2 w-full text-white flex flex-col gap-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-blue-400">
                {project.title}
              </h3>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                {project.shortDescription}
              </p>

              {/* Features */}
              <div>
                <h4 className="font-semibold text-blue-300 mb-2">✨ Features</h4>
                <ul className="list-disc list-inside space-y-1 text-sm sm:text-base text-gray-300">
                  {project.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-semibold text-blue-300 mb-2">🛠 Technologies</h4>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-slate-800 text-blue-300 px-3 py-1 rounded-full 
                                 text-xs sm:text-sm shadow-md border border-slate-600 
                                 hover:border-blue-400 transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-4">
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 
                             hover:from-blue-500 hover:to-cyan-500 rounded-lg 
                             text-sm sm:text-base font-medium shadow-md transition"
                >
                  🚀 Live Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg 
                             text-sm sm:text-base font-medium shadow-md transition"
                >
                  📂 GitHub
                </a>
                <Link
                  to={`/projects/${project.id}`}
                  className="px-4 py-2 border border-blue-400 hover:bg-blue-500 
                             hover:text-white rounded-lg text-sm sm:text-base 
                             font-medium transition"
                >
                  📖 Details
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
