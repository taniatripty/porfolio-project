


import image from "../../assets/tripty.jpeg";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen flex items-center justify-center py-20 "
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        {/* Centered Title with Horizontal Line */}
        <div className="flex flex-col items-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-4"
          >
            About Me
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-full max-w-2xl"
          />
        </div>

        {/* Content Container */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Side (70% width) */}
          <motion.div 
            className="lg:w-[70%] flex flex-col"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {/* Name */}
            

            {/* Detailed Information */}
            <div className="space-y-6 text-gray-300">
              <p className="text-lg leading-relaxed">
                Passionate frontend developer with 1+ years of experience creating responsive, 
                user-friendly web applications. Specializing in React.js, Next.js, and modern 
                JavaScript frameworks.
              </p>
              
              <p className="text-lg leading-relaxed">
                My approach combines technical expertise with an eye for design, ensuring 
                applications are not only functional but also visually appealing and intuitive 
                to use.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h3 className="text-xl font-semibold text-cyan-400 mb-3">What I Do</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">▹</span>
                      <span>Web Application Development</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">▹</span>
                      <span>Responsive UI Design</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">▹</span>
                      <span>Performance Optimization</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-cyan-400 mb-3">My Interests</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">▹</span>
                      <span>Digital Painting & Illustration</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">▹</span>
                      <span>Hiking & Outdoor Activities</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">▹</span>
                      <span>Emerging Web Technologies</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side (30% width) - Image */}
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
              src={image}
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
      </div>
    </section>
  );
};

export default About;


