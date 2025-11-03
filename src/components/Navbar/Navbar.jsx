import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
   <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
  <div className={styles.container}>
    <div className={styles.logo}>Roaa Mounir</div>

    <div className={styles.hamburger} onClick={toggleMenu}>
      <span></span>
      <span></span>
      <span></span>
    </div>

    <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}>
      <li><a href="/" onClick={() => setMenuOpen(false)}>Home</a></li>
      <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
      <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
      <li><a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a></li>
   </ul>
  </div>
</nav>

  );
};

export default Navbar;
