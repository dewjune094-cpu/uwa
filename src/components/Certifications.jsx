import "./Certifications.css";
import heroImage from "../assets/images/hero.png";

export const certifications = [
  {
    title: "Javascript Essentials 1&2",
    issuer: "Frontend Masters",
    year: "2025",
    description: "A complete foundational program covering modern JavaScript syntax, DOM handling, and asynchronous programming.",
    image: heroImage,
    badge: "Verified",
    link: "https://www.credly.com/badges/63b57648-aaaa-489e-b155-72b134fb2047",
  },
  {
    title: "Python Data Science",
    issuer: "Coursera",
    year: "2024",
    description: "Practical data science certificate covering pandas, NumPy, visualization, and model evaluation.",
    image: heroImage,
    badge: "Certificate",
    link: "https://coursera.org",
  },
  {
    title: "HTML Esssentials",
    issuer: "LinkedIn Learning",
    year: "2024",
    description: "A focused curriculum on semantic HTML, accessibility, and modern markup best practices.",
    image: heroImage,
    badge: "Complete",
    link: "https://linkedin.com/learning",
  },
];

export default function Certifications({ onViewAllCertificates }) {
  return (
    <section className="certifications" aria-label="Certifications">
      <div className="section-heading certifications-heading">
        <p className="section-number">04 — certificates</p>
        <button type="button" className="section-copy" onClick={onViewAllCertificates}>
           credentials <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="certifications-grid">
        {certifications.map((cert) => (
          <div key={cert.title} className="certification-card">
            <div className="cert-logo">
              <img src={cert.image} alt={`${cert.issuer} logo`} />
            </div>
            <h3 className="cert-title">{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-verify">
              &lt; VERIFY &gt;
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}