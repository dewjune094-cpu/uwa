import "./Stats.css";

const stats = [
  ["10+", "PROJECTS"],
  ["5+", "TECH STACK"],
  ["3+", "CERTIFICATES"],
  ["∞", "LEARNING"],
];

export default function Stats() {
  return (
    <div className="stats">
      {stats.map((item, index) => (
        <div className="stat" key={index}>
          <h3>{item[0]}</h3>

          <span>{item[1]}</span>
        </div>
      ))}
    </div>
  );
}
