import "../CSS/airquality.page.css"
export default function Card(props) {
  const numValue = Number(props.value);
  let color = "#EAB308";

  if (Number.isNaN(numValue)) {
    color = "#64748B";
  } else if (numValue <= 50) {
    color = "#22C55E";
  } else if (numValue <= 100) {
    color = "#EAB308";
  } else if (numValue <= 150) {
    color = "#F97316";
  } else if (numValue <= 200) {
    color = "#EF4444";
  } else if (numValue <= 250) {
    color = "#A855F7";
  } else if (numValue <= 300) {
    color = "#7F1D1D";
  } else {
    color = "hsl(0, 99%, 51%)";
  }

  return (
    <div className="card">
      <div className="left-card">
        <p>{props.name}</p>
        <div className="value">
          <h4>{props.value}</h4>
          <p>{props.unit}</p>
        </div>
        <p>{props.description}</p>
      </div>
      <div
        className="right-card"
        style={{
          backgroundColor: color,

        }}
      >
        <h5>{props.status}</h5>
      </div>
    </div>
  );
}