import BarChart from "../components/BarChart.jsx";
import { CATEGORIES, WEEKLY_TARGET_KG } from "../data/emissionFactors.js";
import { getLevel, getPersonalTips, round1 } from "../utils/calculate.js";
import { weeklyAverages, getWeekStart } from "../utils/stats.js";

export default function Result({ entry, entries, onNavigate }) {
  // If the user opens this page without calculating first
  if (!entry) {
    return (
      <section className="container section">
        <h1>No result yet</h1>
        <p>Fill in the calculator first.</p>
        <button className="btn btn-primary" onClick={() => onNavigate("calculator")}>Go to calculator</button>
      </section>
    );
  }

  const { result, answers } = entry;
  const level = getLevel(result.total);
  const tips = getPersonalTips(answers);

  // This week's student average (all entries from this week)
  const thisWeek = weeklyAverages(entries).find((w) => w.week === getWeekStart(entry.date));
  const difference = round1(result.total - thisWeek.average);

  // Turn the result object into a list for the bar chart
  const chartItems = Object.keys(CATEGORIES).map((key) => ({
    label: `${CATEGORIES[key].icon} ${CATEGORIES[key].label}`,
    value: result[key],
    color: CATEGORIES[key].color,
  }));

  // Yearly estimate in tonnes: kg per week * 52 weeks / 1000
  const yearlyTonnes = round1((result.total * 52) / 1000);

  return (
    <section className="container section">
      <h1>Your weekly footprint{entry.name !== "Anonymous" ? `, ${entry.name}` : ""}</h1>

      <div className="result-summary">
        <div className="result-total" style={{ borderColor: level.color }}>
          <span className="result-number">{result.total}</span>
          <span className="result-unit">kg CO2 / week</span>
          <span className="badge" style={{ background: level.color }}>{level.name}</span>
        </div>
        <div className="result-text">
          <p>{level.message}</p>
          <ul>
            <li>That is about <strong>{yearlyTonnes} tonnes</strong> of CO2 per year.</li>
            <li>The sustainable target is <strong>{WEEKLY_TARGET_KG} kg</strong> per week.</li>
            <li>
              You are <strong>{Math.abs(difference)} kg {difference > 0 ? "above" : "below"}</strong> this
              week's student average ({thisWeek.average} kg).
            </li>
          </ul>
        </div>
      </div>

      <h2>Where does it come from?</h2>
      <BarChart items={chartItems} />

      <h2>Your best next steps</h2>
      <p className="lead">These changes would save the most CO2 for you:</p>
      <ul className="tip-list">
        {tips.map((tip) => (
          <li key={tip.text} className="tip">
            <span className="tip-icon" aria-hidden="true">{CATEGORIES[tip.category].icon}</span>
            <span className="tip-text">{tip.text}</span>
            <span className="tip-saving">−{tip.saving} kg/week</span>
          </li>
        ))}
      </ul>

      <div className="form-buttons">
        <button className="btn btn-light" onClick={() => onNavigate("calculator")}>Calculate again</button>
        <button className="btn btn-light" onClick={() => onNavigate("tips")}>Weekly challenges</button>
        <button className="btn btn-primary" onClick={() => onNavigate("community")}>Compare with students</button>
      </div>
    </section>
  );
}
