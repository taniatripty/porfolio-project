

import React from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function Background() {
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <div style={{ 
      position: "fixed", 
      top: 0, 
      left: 0, 
      width: "100%", 
      height: "100%",
      zIndex: -1,
      background: "radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%)"
    }}>
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: true },
          background: {
            color: "transparent",
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: true,
                mode: "push",
              },
              onHover: {
                enable: true,
                mode: "slow",
                parallax: {
                  enable: true,
                  force: 60,
                  smooth: 10
                }
              },
              resize: true,
            },
            modes: {
              push: {
                quantity: 3,
              },
              slow: {
                factor: 3,
                radius: 200,
              }
            },
          },
          particles: {
            color: {
              value: ["#FFFFFF", "#9CECFB", "#65C7F7", "#0052D9"],
            },
            move: {
              direction: "none",
              enable: true,
              outModes: "out",
              random: true,
              speed: 0.3,
              straight: false,
              trail: {
                enable: true,
                length: 10,
                fillColor: "#000000"
              }
            },
            number: {
              density: {
                enable: true,
                area: 800,
              },
              value: 150,
            },
            opacity: {
              value: { min: 0.1, max: 0.5 },
              animation: {
                enable: true,
                speed: 1,
                sync: false
              }
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 0.5, max: 3 },
              animation: {
                enable: true,
                speed: 4,
                minimumValue: 0.1,
                sync: false
              }
            },
            twinkle: {
              particles: {
                enable: true,
                frequency: 0.05,
                opacity: 1
              }
            },
            wobble: {
              enable: true,
              distance: 5,
              speed: 1
            }
          },
          detectRetina: true,
          motion: {
            reduce: {
              factor: 2,
              value: true
            }
          }
        }}
      />
    </div>
  );
}