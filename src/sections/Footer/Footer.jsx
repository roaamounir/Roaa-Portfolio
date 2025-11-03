import React from "react";
import styles from "./Footer.module.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <a href="/" className={styles.backToTop}>
          ↑ Back to Top
        </a>
      </div>

      <div className={styles.socials}>
        <a href="https://github.com/roaamounir" target="_blank" rel="noopener noreferrer">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/roaamounir96/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin />
        </a>
        <a href="mailto:roaamounir211@gmail.com">
          <FaEnvelope />
        </a>
      </div>

      <p className={styles.copy}>
        &copy; {new Date().getFullYear()} Roaa Mounir. All Rights Reserved.
      </p>
    </footer>
  );
}
