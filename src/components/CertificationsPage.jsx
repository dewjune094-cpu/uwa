import { useEffect } from "react";
import { certifications } from "./Certifications";
import "./Certifications.css";

export default function CertificationsPage({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section className="certifications certifications-page" aria-labelledby="certifications-page-heading">
      <div className="certifications-page-header">
        <div>
          <p id="certifications-page-heading" className="section-number">04 — certificates</p>
          <h1>all credentials</h1>
        </div>
        <button type="button" className="certifications-page-back" onClick={onBack}>
          ← back
        </button>
      </div>

      <p className="projects-page-description">
        A clean gallery of every certificate and credential, each with a quick summary and issuer details.
      </p>

      <div className="certifications-grid">
        {certifications.map((cert) => (
          <a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="certification-card"
          >
            <div className="certification-line-container" aria-hidden="true" />
            <img
              src={cert.image}
              alt={`${cert.title} certification`}
              className="certification-image"
            />
            <h3>
              {cert.title}
              <span className="external-icon" aria-hidden="true">↗</span>
            </h3>
            <div className="certification-meta">
              <span>{cert.issuer}</span>
              <span>{cert.year}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
