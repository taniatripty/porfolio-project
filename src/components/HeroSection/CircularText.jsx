import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const CircularText = ({
  text = " *EXPRESS*MONGODB*REACT*NEXT.JS*JAVASCRIPT*TAILWIND*",
  radius = 100,
  spinDuration = 20,
  onHover = "speedUp",
  className = "",
  fontSize = "16px",
  fontColor = "#22d3ee", // cyan-400
  hoverColor = "#0ea5e9", // blue-500
  reverse = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (containerRef.current) {
      setDimensions({
        width: containerRef.current.offsetWidth,
        height: containerRef.current.offsetHeight
      });
    }
  }, []);

  const characters = text.split("");
  const rotationAngle = 360 / characters.length;

  const getSpeed = () => {
    if (!isHovered) return spinDuration;
    if (onHover === "speedUp") return spinDuration / 2;
    if (onHover === "slowDown") return spinDuration * 2;
    if (onHover === "stop") return 0;
    return spinDuration;
  };

  return (
    <div 
      ref={containerRef}
      className={`relative ${className}`}
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ rotate: reverse ? -360 : 360 }}
        transition={{
          duration: getSpeed(),
          ease: "linear",
          repeat: Infinity,
        }}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
        }}
      >
        {characters.map((char, index) => (
          <motion.span
            key={index}
            style={{
              position: "absolute",
              left: "50%",
              top: "0",
              transform: `rotate(${rotationAngle * index}deg)`,
              transformOrigin: `0 ${radius}px`,
              fontSize: fontSize,
              color: isHovered ? hoverColor : fontColor,
              fontWeight: "500",
              transition: "color 0.3s ease",
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.div>

      {/* Center dot */}
      <div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          backgroundColor: isHovered ? hoverColor : fontColor,
          transition: "background-color 0.3s ease",
        }}
      />
    </div>
  );
};

export default CircularText;