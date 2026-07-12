import "./Stack.css";

const previewItems = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Laravel",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "PyTorch",
  "Claude Code",
  "+ more",
];

export default function Stack({ onViewAllStack }) {
  return (
    <section className="stack" aria-labelledby="stack-heading">
      <div className="stack-header">
        <p id="stack-heading" className="section-number stack-label">
          03 — stack
        </p>
        <button type="button" className="section-copy stack-action" onClick={onViewAllStack}>
          view all <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="stack-grid">
        {previewItems.map((item) => (
          <span key={item} className="stack-chip">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
