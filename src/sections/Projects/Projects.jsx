import React from "react";
import styles from "./Projects.module.css";
import { Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const projects = [
  {
    title: "Coffee Shop Web App (Next.js, React, MUI)",
    description:
      "Modern, responsive coffee shop web app with server-side rendering and optimized performance.",
    image: "/projects/coffee.png",
    demo: "https://coffee-oizgu85qc-roaamounir211-2896s-projects.vercel.app/",
    repo: "https://github.com/roaamounir/coffee-app.git",
  },
  {
    title: "Book Store App (MongoDB, Express, React, Node.js)",
    description:
      "Full-stack bookstore application with user authentication, product management, and dynamic data handling.",
    image: "/projects/bookStore.png",
    demo: "https://bookstore-git-main-roaamounir211-2896s-projects.vercel.app/",
    repo: "https://github.com/roaamounir/bookstore.git",
  },
  {
    title: "Movies App (React, Redux, MUI, TMDB API)",
    description:
      "Responsive movies app fetching data from TMDB API with modern UI components and Redux state management.",
    image: "/projects/movies.png",
    demo: "https://movies-app-n4vh-kngffuxr9-roaamounir211-2896s-projects.vercel.app/",
    repo: "https://github.com/roaamounir/movies-app.git",
  },
];

export default function Projects() {
  return (
    <section className={styles.projectsSection} id="projects">
      <h2 className={styles.title}>
        My <span className={styles.accent}>Projects</span>
      </h2>

      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={40}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
        }}
        className={styles.projectsSwiper}
      >
        {projects.map((project, index) => (
          <SwiperSlide key={index}>
            <div className={styles.projectCard}>
              <img
                src={project.image}
                alt={project.title}
                className={styles.projectImage}
              />
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>
                  {project.description}
                </p>
                <div className={styles.projectButtons}>
                  <Button variant="contained" href={project.demo} target="_blank">
                    Live Demo
                  </Button>
                  <Button variant="outlined" href={project.repo} target="_blank">
                    GitHub
                  </Button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
