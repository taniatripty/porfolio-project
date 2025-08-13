

import { motion } from "framer-motion";

const skillsData = [
  {
    title: "Frontend",
    subtitle: "UI & client-side",
    gradient: "conic-gradient(from 0deg, #ff7a18, #ff4e50, #ffb199, #ff7a18)",
    accent: "linear-gradient(180deg,#ff7a18,#ff4e50)",
    skills: [
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", proficiency: 90 },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", proficiency: 85 },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", proficiency: 80 },
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", proficiency: 85 },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", proficiency: 75 },
      { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", proficiency: 80 },
    ],
  },
  {
    title: "Backend",
    subtitle: "Server & DB",
    gradient: "conic-gradient(from  #34d399, #10b981, #06b6d4, #34d399)",
    accent: "linear-gradient(180deg,#34d399,#10b981)",
    skills: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", proficiency: 75 },
      { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", proficiency: 70 },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", proficiency: 65 },
    ],
  },
  {
    title: "Tools",
    subtitle: "Workflow & design",
    gradient: "conic-gradient(from 0deg, #7c3aed, #4f46e5, #06b6d4, #7c3aed)",
    accent: "linear-gradient(180deg,#7c3aed,#4f46e5)",
    skills: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", proficiency: 80 },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", proficiency: 85 },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", proficiency: 90 },
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", proficiency: 70 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="w-full py-12 sm:py-16 md:py-20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center mb-12 md:mb-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-4"
          >
            My Skills
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-full max-w-xs sm:max-w-md md:max-w-2xl"
          />
        </div>

        {/* Skills Grid */}
        <div className="grid gap-5 sm:gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((category) => (
            <div
              key={category.title}
              className="relative group rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              {/* Glow Border (hidden on mobile for performance) */}
              <div
                className="hidden sm:block absolute -inset-0.5 rounded-xl opacity-70 group-hover:opacity-100 blur-md"
                style={{
                  background: category.gradient,
                  zIndex: -1,
                  animation: "rotate 6s linear infinite",
                  willChange: "transform",
                }}
              />

              {/* Category Card */}
              <div className="relative bg-gray-900 rounded-xl h-full overflow-hidden border border-gray-800">
                
                {/* Header */}
                <div className="flex items-center gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-800">
                  <div
                    className="w-1 h-8 sm:h-10 rounded-full"
                    style={{ background: category.accent }}
                  />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400">{category.subtitle}</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="p-3 sm:p-4 md:p-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex flex-col items-center gap-2 sm:gap-3 p-2 sm:p-3 md:p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors duration-200"
                    >
                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center">
                        <img
                          src={skill.icon}
                          alt={`${skill.name} icon`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                      <div className="text-center w-full">
                        <span className="text-white text-xs sm:text-sm font-medium break-words">
                          {skill.name}
                        </span>
                        {/* Proficiency Bar */}
                        <div className="w-full bg-gray-700 rounded-full h-1 sm:h-1.5 mt-1 sm:mt-2">
                          <div
                            className="h-1 sm:h-1.5 rounded-full"
                            style={{
                              width: `${skill.proficiency}%`,
                              background: category.accent,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

