

import { motion } from "framer-motion";

const skillsData = [
  {
    title: "Frontend",
    subtitle: "UI & client-side",
    gradient: "conic-gradient(from 0deg, #ff6a00, #ff3d00, #ff6a00, #ff9e2c)",
    accent: "#ff6a00",
    skills: [
      {
    name: "HTML5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    proficiency: 90,
  },
  {
    name: "CSS3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    proficiency: 85,
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    proficiency: 80,
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    proficiency: 75,
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    proficiency: 85,
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    proficiency: 75,
  },
  {
    name: "Tailwind",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    proficiency: 80,
  },
    ],
  },
  {
    title: "Backend",
    subtitle: "Server & DB",
    gradient: "conic-gradient(from 0deg, #10b981, #06b6d4, #10b981)",
    accent: "#10b981",
    skills: [
       {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    proficiency: 75,
  },
  {
    name: "Express",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    proficiency: 70,
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    proficiency: 75,
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    proficiency: 70,
  },
  {
    name: "Prisma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
    proficiency: 70,
  },
    ],
  },
  {
    title: "Tools",
    subtitle: "Workflow & design",
    gradient: "conic-gradient(from 0deg, #7c3aed, #4f46e5, #06b6d4, #7c3aed)",
    accent: "#7c3aed",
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
    <section id="skills" className="w-full py-12 sm:py-16 md:py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Title */}
        <div className="flex flex-col items-center mb-12 md:mb-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text  bg-gradient-to-r from-blue-500 to-cyan-400 mb-4"
          >
            My Skills
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent w-full max-w-xs sm:max-w-md md:max-w-2xl"
          />
        </div>

        {/* Skills Grid */}
        <div className="grid gap-6 sm:gap-8 md:gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((category) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-xl overflow-hidden transition-all duration-300 group"
            >
              {/* Enhanced Animated Border */}
              <div className="absolute -inset-0.5 rounded-xl overflow-hidden p-0.5">
                <div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-transparent"
                  style={{
                    background: `conic-gradient(
                      from var(--gradient-angle),
                      ${category.accent},
                      #${Math.floor(Math.random()*16777215).toString(16)},
                      ${category.accent}
                    )`,
                    animation: "rotate-gradient 4s linear infinite",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-gray-950/30 to-gray-950/80 backdrop-blur-[1px]" />
              </div>

              {/* Card Content */}
              <div className="relative bg-gray-900 rounded-xl h-full overflow-hidden border border-gray-800 shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Header */}
                <div className="flex items-center gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-gray-800">
                  <div className="w-1 h-10 rounded-full" style={{ background: category.accent }} />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white">{category.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-400">{category.subtitle}</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -5 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-all duration-200"
                    >
                      <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
                        <img 
                          src={skill.icon} 
                          alt={skill.name} 
                          className="w-full h-full object-contain" 
                          loading="lazy"
                          style={{ filter: `drop-shadow(0 0 6px ${category.accent}40)` }}
                        />
                      </div>
                      <div className="text-center w-full">
                        <span className="text-white text-xs sm:text-sm font-medium">{skill.name}</span>
                        <div className="w-full bg-gray-700 rounded-full h-1 sm:h-1.5 mt-1 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.proficiency}%` }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-1 sm:h-1.5 rounded-full"
                            style={{ background: category.accent }}
                          />
                        </div>
                        <span className="text-xs text-gray-400 mt-1">{skill.proficiency}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
        @property --gradient-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        
        @keyframes rotate-gradient {
          0% {
            --gradient-angle: 0deg;
          }
          100% {
            --gradient-angle: 360deg;
          }
        }
      `}</style>
    </section>
  );
}