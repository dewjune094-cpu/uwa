import { useState } from "react";
import "./Projects.css";

const projects = [
  {
    title: "The Birrels Boracay",
    description:
      "Drop in a second project here with a short summary, stack, and a link to the live version or repo.",
    stack: ["React", "Node", "Firebase"],
    featured: false,
    link: "#",
  },
  {
    title: "Linya",
    description:
      "A machine learning-powered mobile application that classifies abaca fiber quality from images for faster and more accurate grading.",
    stack: ["React", "Node", "Capacitor", "TensorFlow Lite", "SQLite"],
    featured: true,
    funded: true,
    link: "#",
  },
  {
    title: "Portfolio Redesign",
    description:
      "A custom portfolio website built with modern animations, responsive layout, and optimized performance for showcasing work.",
    stack: ["React", "Vite", "CSS"],
    featured: false,
    link: "#",
  },
];

export default function Projects({ onViewAllProjects, onViewFullHistory }) {
  const [cards, setCards] = useState(projects);
  const [animatingIndex, setAnimatingIndex] = useState(null);

  function handleCycle(clickedIndex) {
    if (clickedIndex === 1 || animatingIndex !== null) return; // Center card clicked or already animating — do nothing
    setAnimatingIndex(clickedIndex);
    const delay = 680; // Synchronized with CSS animation duration
    if (clickedIndex === 0) {
      // Left card clicked → slide it into center and push the center card left
      setTimeout(() => {
        setCards(([left, center, right]) => [center, left, right]);
        setAnimatingIndex(null);
      }, delay);
    } else {
      // Right card clicked → slide it into center and push the center card right
      setTimeout(() => {
        setCards(([left, center, right]) => [left, right, center]);
        setAnimatingIndex(null);
      }, delay);
    }
  }

  function getCardAnimationClass(index) {
    if (animatingIndex === 0) {
      if (index === 0) return "is-sliding-center-from-left";
      if (index === 1) return "is-sliding-left-from-center";
    }

    if (animatingIndex === 2) {
      if (index === 2) return "is-sliding-center-from-right";
      if (index === 1) return "is-sliding-right-from-center";
    }

    return "";
  }

  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <p className="section-number">01— projects</p>
        <button type="button" className="section-copy" onClick={onViewAllProjects}>
          all projects <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="projects-grid">
        {cards.map((project, index) => {
          const positionClass =
            index === 0 ? "left" : index === 1 ? "center" : "right";

          return (
            <article
              className={`project-card ${positionClass}${project.featured ? " featured" : ""} ${animatingIndex !== null ? "is-animating" : ""} ${getCardAnimationClass(index)}`}
              key={project.title}
              onClick={() => handleCycle(index)}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleCycle(index);
                }
              }}
            >
              <div className="project-card__meta">
                <span className="project-label">built</span>
                <div className="project-badges">
                  {project.featured && <span className="project-chip">featured</span>}
                  {project.funded && (
                    <span className="project-chip project-chip--funded" title="Funded project">
                      <span aria-hidden="true">◉</span> funded
                    </span>
                  )}
                </div>
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <ul className="project-tags">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a className="project-link" href={project.link}>
                view project ↗
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}