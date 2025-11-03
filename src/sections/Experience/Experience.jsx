import React from "react";
import styles from "./Experience.module.css";
import { FaGraduationCap, FaLaptopCode } from "react-icons/fa";

export default function Experience() {
  const experiences = [
    {
      title: "Front-End Diploma – Route Academy",
      duration: "Mar 2025 – sep 2025",
      description:
        "Completed a professional diploma in Front-End development covering HTML, CSS, Bootstrap, JavaScript, and React.js. Built multiple responsive projects and developed strong teamwork and version control skills.",
      icon: <FaGraduationCap />,
    },
    {
      title:
        "Full Stack MERN Internship – Information Technology Institute (ITI)",
      duration: "Jul 2025 – Present",
      description:
        "Currently interning as a Full Stack Developer, focusing on the MERN stack (MongoDB, Express.js, React.js, Node.js). Working on real-world web applications integrating APIs and deploying projects.",
      icon: <FaLaptopCode />,
    },
  ];

  return (
    <section className={styles.experienceSection} id="experience">
      <h2 className={styles.title}>
        Experience <span>& Education</span>
      </h2>

      <div className={styles.timeline}>
        {experiences.map((exp, index) => (
          <div
            key={index}
            className={`${styles.card} ${
              index % 2 === 0 ? styles.left : styles.right
            }`}
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className={styles.icon}>{exp.icon}</div>
            <div className={styles.details}>
              <h3>{exp.title}</h3>
              <span className={styles.duration}>{exp.duration}</span>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
