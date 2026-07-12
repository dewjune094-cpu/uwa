import { useEffect } from "react";
import "./Stack.css";

const stackGroups = [
  {
    title: "Front end",
    description: "Interfaces, interaction design, and product experience.",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "Vite"],
  },
  {
    title: "Back end",
    description: "Reliable APIs, services, and system architecture.",
    items: ["Node.js", "Python", "Laravel", "PostgreSQL", "REST APIs", "GraphQL"],
  },
  {
    title: "Cloud & tools",
    description: "Deployment, automation, and delivery pipelines.",
    items: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "CI/CD", "Linux"],
  },
  {
    title: "AI & data",
    description: "Model workflows, experimentation, and intelligent products.",
    items: ["PyTorch", "Claude Code", "OpenAI APIs", "LangChain", "Pinecone", "Vector Search"],
  },
];

export default function StackPage({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section className="stack stack-page" aria-labelledby="stack-page-heading">
      <div className="stack-header stack-page-header">
        <div>
          <p id="stack-page-heading" className="section-number stack-label">
            03 — stack
          </p>
          <h1 className="stack-page-title">full stack</h1>
        </div>
        <button type="button" className="stack-page-back" onClick={onBack}>
          <span aria-hidden="true">←</span> back
        </button>
      </div>

      <p className="stack-page-description">
        A practical toolkit for building polished interfaces, scalable services, and AI-enabled products.
      </p>

      <div className="stack-detail-groups" aria-live="polite">
        {stackGroups.map((group) => (
          <div key={group.title} className="stack-detail-group">
            <div className="stack-detail-group-header">
              <h4>{group.title}</h4>
              <p>{group.description}</p>
            </div>

            <div className="stack-detail-group-list">
              {group.items.map((item) => (
                <span key={item} className="stack-chip stack-chip--detail">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
