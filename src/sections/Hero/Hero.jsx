import React from "react";
import styles from "./Hero.module.css";
import { Button } from "@mui/material";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import heroAvatar from "../../assets/images/coding-girl.png";

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>Hi, I’m Roaa Mounir</h1>

        <p className={styles.subtitle}>
          I'm Roaa Mounir, a <span className="bold">Front-End Developer</span> with a strong focus on creating
          elegant, fast, and responsive web applications using React and modern
          web technologies. I’m passionate about turning great ideas into
          beautiful digital experiences that make a difference.
        </p>

        <div className={styles.ctas}>
          <a
            href="/assets/Roaa-Mounir-CV.pdf"
            download
            className={styles.downloadBtn}
          >
            Download CV
          </a>

          <Button variant="outlined">View Projects</Button>
        </div>

        <div className={styles.socials}>
          <a
            href="https://github.com/roaamounir"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/roaamounir96/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:roaamounir211@gmail.com"
            className={styles.iconLink}
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      <div className={styles.avatarWrapper}>
        <img src={heroAvatar} alt="Roaa Mounir" />
      </div>
    </section>
  );
}
