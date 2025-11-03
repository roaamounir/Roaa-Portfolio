import React from "react";
import styles from "./Skills.module.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiAngular, SiTailwindcss } from "react-icons/si"; 

import { SiMui, SiBootstrap, SiFigma } from "react-icons/si";

const skills = [
  { icon: <FaHtml5 />, name: "HTML5", color: "#E34F26" },
  { icon: <FaCss3Alt />, name: "CSS3", color: "#1572B6" },
  { icon: <FaJsSquare />, name: "JavaScript", color: "#F7DF1E" },
  { icon: <FaReact />, name: "React.js", color: "#61DAFB" },
  { icon: <SiMui />, name: "MUI", color: "#007FFF" },
  { icon: <SiBootstrap />, name: "Bootstrap", color: "#7952B3" },
  { icon: <FaGitAlt />, name: "Git", color: "#F05033" },
  { icon: <FaGithub />, name: "GitHub", color: "#fff" },
  { icon: <SiAngular />, name: "Angular", color: "#DD0031" },
  { icon: <SiFigma />, name: "Figma", color: "#A259FF" },
  { icon: <SiTailwindcss />, name: "Tailwind", color: "#38BDF8" },
];

const Skills = () => {
  return (
    <section className={styles.skillsSection} id="skills">
      <h2 className={styles.title}>
        My <span>Skills</span>
      </h2>
      <div className={styles.skillsSlider}>
        <div className={styles.skillsTrack}>
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className={styles.skillCard}
              style={{ "--skill-color": skill.color }}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className={styles.icon}>{skill.icon}</div>
              <p>{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
