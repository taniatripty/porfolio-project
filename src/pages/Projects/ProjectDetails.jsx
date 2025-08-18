// // // ProjectDetails.jsx
// import React from "react";
// import { useParams, useNavigate } from "react-router";
// import Slider from "react-slick";
// import projectsData from "./project";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const sliderSettings = {
//   dots: true,
//   infinite: true,
//   speed: 600,
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   arrows: true,
//   adaptiveHeight: true,
//   autoplay: true,
//   autoplaySpeed: 3500,
//   pauseOnHover: true,
// };

// export default function ProjectDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const project = projectsData.find((p) => p.id === parseInt(id));

//   if (!project) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen text-white bg-gray-900">
//         <h2 className="text-3xl font-semibold mb-4">Project Not Found</h2>
//         <button
//           onClick={() => navigate("/projects")}
//           className="mt-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-lg font-medium"
//         >
//           Back to Projects
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen mt-16 p-8  text-white flex flex-col gap-10 max-w-6xl mx-auto">
//       {/* Project Header */}
//       <div className="flex flex-col md:flex-row gap-6 items-start">
//         <div className="flex-1">
//           <h1 className="text-5xl font-bold mb-4">{project.title}</h1>
//           <p className="text-lg text-gray-300">{project.detailsDescription}</p>
//         </div>
//       </div>

//       {/* Features */}
//       <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
//         <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">
//           Features
//         </h3>
//         <ul className="list-disc list-inside space-y-2 text-gray-200">
//           {project.features.map((f, i) => (
//             <li key={i}>{f}</li>
//           ))}
//         </ul>
//       </div>

//       {/* Technologies */}
//       <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
//         <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">
//           Technologies
//         </h3>
//         <div className="flex flex-wrap gap-3 mt-2">
//           {project.technologies.map((tech, i) => (
//             <span
//               key={i}
//               className="bg-cyan-600 text-black font-medium px-3 py-1 rounded-full shadow-md"
//             >
//               {tech}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Screenshots Carousel */}
//       <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
//         <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">
//           Screenshots
//         </h3>
//         <Slider {...sliderSettings}>
//           {project.screenshots.map((src, i) => (
//             <div key={i} className="w-full flex justify-center">
//               <img
//                 src={src}
//                 alt={`${project.title} screenshot ${i + 1}`}
//                 className="w-full max-h-[500px] object-contain rounded-lg shadow-lg"
//               />
//             </div>
//           ))}
//         </Slider>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex flex-wrap gap-4 justify-center mt-6">
//         <a
//           href={project.liveDemo}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-lg font-medium shadow-md"
//         >
//           Live Demo
//         </a>
//         <a
//           href={project.github}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="px-6 py-3 bg-gray-700 hover:bg-gray-600 transition rounded-lg font-medium shadow-md"
//         >
//           GitHub
//         </a>
//         <button
//           onClick={() => navigate("/projects")}
//           className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 transition rounded-lg font-medium shadow-md"
//         >
//           Back
//         </button>
//       </div>
//     </div>
//   );
// }

// ProjectDetails.jsx
import React from "react";
import { useParams, useNavigate } from "react-router";
import Slider from "react-slick";
import projectsData from "./project";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  adaptiveHeight: true,
  autoplay: true,
  autoplaySpeed: 3500,
  pauseOnHover: true,
};

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projectsData.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white bg-gray-900">
        <h2 className="text-3xl font-semibold mb-4">Project Not Found</h2>
        <button
          onClick={() => navigate("/projects")}
          className="mt-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-lg font-medium"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-20 p-8 text-gray-100 flex flex-col gap-10 max-w-6xl mx-auto">
      {/* Project Header */}
      <div className="flex flex-col md:flex-row gap-8 items-start bg-gray-800/60 p-6 rounded-2xl shadow-lg">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-cyan-400">
            {project.title}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {project.detailsDescription}
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="bg-gray-800/60 p-6 rounded-2xl shadow-lg">
        <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">
          ✨ Features
        </h3>
        <ul className="list-disc list-inside space-y-2 text-gray-200">
          {project.features.map((f, i) => (
            <li key={i} className="hover:text-cyan-400 transition">
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="bg-gray-800/60 p-6 rounded-2xl shadow-lg">
        <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">
          🛠 Technologies
        </h3>
        <div className="flex flex-wrap gap-3 mt-2">
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="border border-cyan-500 text-cyan-400 px-4 py-1.5 rounded-full shadow-md hover:bg-cyan-500 hover:text-gray-900 transition font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Screenshots Carousel */}
      <div className="bg-gray-800/60 p-6 rounded-2xl shadow-lg">
        <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">
          📸 Screenshots
        </h3>
        <Slider {...sliderSettings}>
          {project.screenshots.map((src, i) => (
            <div key={i} className="w-full flex justify-center">
              <img
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                className="w-full max-h-[500px] object-contain rounded-lg shadow-xl border border-gray-700"
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center mt-6">
        <a
          href={project.liveDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 transition rounded-lg font-medium shadow-md"
        >
          <ExternalLink size={18} /> Live Demo
        </a>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 transition rounded-lg font-medium shadow-md"
        >
          <Github size={18} /> GitHub
        </a>
        <button
          onClick={() => navigate("/projects")}
          className="flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 transition rounded-lg font-medium shadow-md"
        >
          <ArrowLeft size={18} /> Back
        </button>
      </div>
    </div>
  );
}
