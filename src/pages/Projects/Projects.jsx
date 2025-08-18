
import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { Link } from "react-router";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import projectsData from "./project";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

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
  accessibility: true,
  draggable: true,
};

const Projects = () => {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="projects"
      className="w-full py-20 px-4 sm:px-8 min-h-screen flex flex-col items-center 
                 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      {/* Heading */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center mb-12 sm:mb-16 w-full max-w-7xl"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-4 text-center">
          My Projects
        </h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent w-full max-w-2xl"
        />
        <p className="mt-6 text-gray-400 text-center max-w-3xl">
          Here are some of my featured projects. Click on any project to view detailed case study.
        </p>
      </motion.div>

      {/* Projects List */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl w-full flex flex-col gap-12 sm:gap-16"
      >
        {projectsData.map((project) => (
          <motion.div
            key={project.id}
            variants={item}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-center rounded-2xl 
                       p-6 sm:p-8 shadow-xl bg-slate-900/70 backdrop-blur-md 
                       border border-slate-700 hover:border-blue-500/60
                       hover:shadow-blue-500/20 transition-all duration-300"
          >
            {/* Left: Slider */}
            <div className="lg:w-1/2 w-full rounded-xl overflow-hidden shadow-lg relative group">
              <Slider {...sliderSettings} className="project-slider">
                {project.screenshots.map((src, idx) => (
                  <div key={idx} className="w-full aspect-video">
                    <img
                      src={src}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      className="w-full h-full object-cover 
                                 group-hover:scale-[1.02] transition duration-500"
                      loading="lazy"
                    />
                  </div>
                ))}
              </Slider>
            </div>

            {/* Right: Info */}
            <div className="lg:w-1/2 w-full text-white flex flex-col gap-4 sm:gap-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-blue-400 mb-1">
                  {project.title}
                </h3>
                <span className="text-sm text-blue-300/80">
                  {project.category || "Web Application"}
                </span>
              </div>
              
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                {project.shortDescription}
              </p>

              {/* Features */}
              <div>
                <h4 className="font-semibold text-blue-300 mb-2 flex items-center gap-2">
                  <span className="text-blue-400">✦</span> Key Features
                </h4>
                <ul className="space-y-2 text-sm sm:text-base text-gray-300">
                  {project.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-blue-400 mr-2 mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-semibold text-blue-300 mb-2 flex items-center gap-2">
                  <span className="text-blue-400">⚙</span> Built With
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-slate-800/80 text-blue-300 px-3 py-1 rounded-full 
                                 text-xs sm:text-sm shadow-md border border-slate-700 
                                 hover:border-blue-400 hover:text-blue-200 transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mt-2">
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 
                               hover:from-blue-500 hover:to-cyan-500 rounded-lg 
                               text-sm font-medium shadow-md transition"
                    aria-label={`View ${project.title} live demo`}
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg 
                               text-sm font-medium shadow-md transition"
                    aria-label={`View ${project.title} source code`}
                  >
                    <Github size={16} />
                    <span>Source Code</span>
                  </a>
                )}
                <Link
                  to={`/projects/${project.id}`}
                  className="flex items-center gap-2 px-4 py-2 border border-blue-400 text-blue-400 hover:bg-blue-500/10 
                             rounded-lg text-sm font-medium transition"
                  aria-label={`View ${project.title} details`}
                >
                  <span>View Details</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;