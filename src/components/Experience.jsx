import "./Experience.css";

const experiences = [
  {
    period: "2025",
    role: "Lead AI Engineer",
    company: "Standard Chartered",
  },
  {
    period: "2025",
    role: "AI Ops Engineer",
    company: "CoE for GenAI · Cambridge",
  },
  {
    period: "2024",
    role: "Senior Full-Stack Developer",
    company: "Core Technology · Cambridge",
  },
  {
    period: "2022",
    role: "Software Engineering Lead",
    company: "PocketDevs",
  },
];

export default function Experience({ onViewFullHistory }) {
  return (
    <section className="experience" id="experience">
      <div className="section-heading experience-heading">
        <div>
          <p className="section-number">02 — experience</p>
        </div>

        <button type="button" className="experience-link" onClick={onViewFullHistory}>
          full history <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="experience-table-wrap">
        <table className="experience-table">
          <tbody>
            {experiences.map((item) => (
              <tr key={`${item.period}-${item.role}-${item.company}`}>
                <td className="experience-year">{item.period}</td>
                <td className="experience-role">{item.role}</td>
                <td className="experience-company">{item.company}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
