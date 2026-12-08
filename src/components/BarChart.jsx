// A simple horizontal bar chart made only with HTML and CSS.
// items = [{ label: "Transport", value: 12.5, color: "#4dabf7" }, ...]
export default function BarChart({ items, unit = "kg", targetValue }) {
  // The longest bar is 100% wide; the others are compared to it
  const maxValue = Math.max(...items.map((item) => item.value), targetValue || 0, 1);

  return (
    <div className="bar-chart">
      {items.map((item) => (
        <div className="bar-row" key={item.label}>
          <span className="bar-label">{item.label}</span>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ width: `${(item.value / maxValue) * 100}%`, background: item.color }}
              role="img"
              aria-label={`${item.label}: ${item.value} ${unit}`}
            />
            {targetValue && (
              <div
                className="bar-target"
                style={{ left: `${(targetValue / maxValue) * 100}%` }}
                title={`Target: ${targetValue} ${unit}`}
              />
            )}
          </div>
          <span className="bar-value">
            {item.value} {unit}
          </span>
        </div>
      ))}
    </div>
  );
}
