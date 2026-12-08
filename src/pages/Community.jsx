import BarChart from "../components/BarChart.jsx";
import { WEEKLY_TARGET_KG } from "../data/emissionFactors.js";
import { weeklyAverages, facultyAverages, formatWeek } from "../utils/stats.js";

export default function Community({ entries, myEntries, onReset }) {
  const weeks = weeklyAverages(entries);
  const faculties = facultyAverages(entries);

  // Compare the last two weeks to see if students are improving
  const last = weeks[weeks.length - 1];
  const previous = weeks[weeks.length - 2];
  const change = last && previous ? Math.round(((last.average - previous.average) / previous.average) * 100) : 0;

  const weekItems = weeks.map((w) => ({
    label: `Week of ${formatWeek(w.week)}`,
    value: w.average,
    color: w.average <= WEEKLY_TARGET_KG ? "#2f9e44" : "#4dabf7",
  }));

  const facultyItems = faculties.map((f) => ({
    label: f.faculty,
    value: f.average,
    color: "#20c997",
  }));

  // Newest entries first, only the last 8
  const recent = [...entries].reverse().slice(0, 8);

  return (
    <section className="container section">
      <h1>Student community</h1>
      <p className="lead">
        How are students doing together? Averages are calculated from all footprints saved in EcoStep.
      </p>

      <div className="stats-row">
        <div className="stat">
          <span className="stat-number">{last ? last.average : 0} kg</span>
          <span className="stat-label">average this week</span>
        </div>
        <div className="stat">
          <span className="stat-number">{last ? last.count : 0}</span>
          <span className="stat-label">students this week</span>
        </div>
        <div className="stat">
          <span className="stat-number" style={{ color: change <= 0 ? "#2f9e44" : "#e03131" }}>
            {change > 0 ? "+" : ""}{change}%
          </span>
          <span className="stat-label">change from last week</span>
        </div>
      </div>

      <h2>Weekly average (kg CO2 per student)</h2>
      <p className="small">The dark line shows the sustainable target of {WEEKLY_TARGET_KG} kg.</p>
      <BarChart items={weekItems} targetValue={WEEKLY_TARGET_KG} />

      <h2>Faculty ranking (lowest is best)</h2>
      <BarChart items={facultyItems} targetValue={WEEKLY_TARGET_KG} />

      <h2>Recent footprints</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th scope="col">Student</th>
              <th scope="col">Faculty</th>
              <th scope="col">Date</th>
              <th scope="col">kg CO2 / week</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.name}{entry.demo ? " (example)" : ""}</td>
                <td>{entry.faculty}</td>
                <td>{new Date(entry.date).toLocaleDateString("en-GB")}</td>
                <td>{entry.result.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>My history</h2>
      {myEntries.length === 0 ? (
        <p>You have not calculated your footprint yet.</p>
      ) : (
        <BarChart
          items={myEntries.map((entry) => ({
            label: new Date(entry.date).toLocaleDateString("en-GB"),
            value: entry.result.total,
            color: "#845ef7",
          }))}
          targetValue={WEEKLY_TARGET_KG}
        />
      )}

      <div className="form-buttons">
        <button className="btn btn-light" onClick={onReset}>Reset all data</button>
      </div>
    </section>
  );
}
