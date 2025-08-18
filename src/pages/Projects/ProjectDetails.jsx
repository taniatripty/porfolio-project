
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
  accessibility: true,
  draggable: true,
};

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projectsData.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white bg-gray-900 p-4">
        <h2 className="text-3xl font-semibold mb-4 text-center">Project Not Found</h2>
        <button
          onClick={() => navigate("/projects")}
          className="mt-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-lg font-medium flex items-center gap-2"
          aria-label="Back to projects"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-8 text-gray-100 flex flex-col gap-8 max-w-6xl mx-auto">
      {/* Back Button (Top) */}
      <button
        onClick={() => navigate("/projects")}
        className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition self-start mb-4"
        aria-label="Back to projects"
      >
        <ArrowLeft size={18} />
        <span>All Projects</span>
      </button>

      {/* Project Header */}
      <section className="flex flex-col md:flex-row gap-8 items-start bg-gray-800/60 p-6 rounded-2xl shadow-lg backdrop-blur-sm">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-cyan-400">
            {project.title}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            {project.detailsDescription}
          </p>
          
          {/* Project Links (Desktop - next to title) */}
          <div className="hidden md:flex gap-4 mt-6">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 transition rounded-lg font-medium text-sm"
                aria-label={`Visit ${project.title} live demo`}
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 transition rounded-lg font-medium text-sm"
                aria-label={`View ${project.title} on GitHub`}
              >
                <Github size={16} /> Source Code
              </a>
            )}
          </div>
        </div>
        
        {/* Project Image/Thumbnail (if available) */}
        {project.thumbnail && (
          <div className="w-full md:w-1/3 lg:w-1/4 flex-shrink-0">
            <img
              src={project.thumbnail}
              alt={`${project.title} thumbnail`}
              className="w-full h-auto rounded-lg object-cover shadow-xl border border-gray-700"
            />
          </div>
        )}
      </section>

      {/* Features & Technologies Side by Side on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Features */}
        <section className="bg-gray-800/60 p-6 rounded-2xl shadow-lg backdrop-blur-sm">
          <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2 flex items-center gap-2">
            <span className="text-cyan-400">✨</span> Key Features
          </h2>
          <ul className="space-y-3">
            {project.features.map((f, i) => (
              <li key={i} className="flex items-start">
                <span className="text-cyan-400 mr-2 mt-1">•</span>
                <span className="text-gray-200 hover:text-cyan-400 transition">
                  {f}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Technologies */}
        <section className="bg-gray-800/60 p-6 rounded-2xl shadow-lg backdrop-blur-sm">
          <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2 flex items-center gap-2">
            <span className="text-cyan-400">🛠</span> Technologies Used
          </h2>
          <div className="flex flex-wrap gap-3 mt-2">
            {project.technologies.map((tech, i) => (
              <span
                key={i}
                className="border border-cyan-500/50 text-cyan-400 px-3 py-1 rounded-full shadow-md hover:bg-cyan-500/10 transition font-medium text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Challenges & Solutions (if available) */}
      {project.challenges && project.challenges.length > 0 && (
        <section className="bg-gray-800/60 p-6 rounded-2xl shadow-lg backdrop-blur-sm">
          <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2 flex items-center gap-2">
            <span className="text-cyan-400">💡</span> Challenges & Solutions
          </h2>
          <div className="space-y-4">
            {project.challenges.map((challenge, i) => (
              <div key={i} className="bg-gray-900/50 p-4 rounded-lg">
                <h3 className="font-medium text-cyan-400 mb-2">
                  {challenge.problem}
                </h3>
                <p className="text-gray-300">{challenge.solution}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Screenshots Carousel */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section className="bg-gray-800/60 p-6 rounded-2xl shadow-lg backdrop-blur-sm">
          <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2 flex items-center gap-2">
            <span className="text-cyan-400">📸</span> Project Screenshots
          </h2>
          <Slider {...sliderSettings} className="slick-slider-custom">
            {project.screenshots.map((src, i) => (
              <div key={i} className="w-full flex justify-center px-2">
                <img
                  src={src}
                  alt={`${project.title} screenshot ${i + 1}`}
                  className="w-full max-h-[500px] object-contain rounded-lg shadow-xl border border-gray-700"
                  loading="lazy"
                />
              </div>
            ))}
          </Slider>
        </section>
      )}

      {/* Project Links (Mobile - at bottom) */}
      <div className="md:hidden flex flex-wrap gap-4 justify-center mt-6">
        {project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 transition rounded-lg font-medium shadow-md"
            aria-label={`Visit ${project.title} live demo`}
          >
            <ExternalLink size={18} /> Live Demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 transition rounded-lg font-medium shadow-md"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={18} /> Source Code
          </a>
        )}
      </div>
    </div>
  );
}