import { WEEKLY_TARGET_KG } from "../data/emissionFactors.js";
import { weeklyAverages } from "../utils/stats.js";

export default function Home({ onNavigate, entries }) {
  const weeks = weeklyAverages(entries);
  const thisWeek = weeks[weeks.length - 1];

  return (
    <>
      {/* Hero section: the first thing the user sees */}
      <section className="hero">
        <div className="container">
          <h1>Small steps. Cleaner air. A greener campus.</h1>
          <p className="hero-text">
            EcoStep helps students calculate their weekly carbon footprint,
            understand where it comes from, and get simple tips to reduce it.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => onNavigate("calculator")}>
              Calculate my footprint
            </button>
            <button className="btn btn-light" onClick={() => onNavigate("community")}>
              See student averages
            </button>
          </div>
        </div>
      </section>

      {/* The problem we want to solve */}
      <section className="container section">
        <h2>Why does it matter?</h2>
        <div className="card-grid">
          <article className="card">
            <h3>🌍 Climate change</h3>
            <p>
              Everyday choices – how we travel, what we eat, how we heat our
              homes – produce CO2. Most people do not know how big their own
              footprint is.
            </p>
          </article>
          <article className="card">
            <h3>🏙️ Air in Sarajevo</h3>
            <p>
              In winter, Sarajevo often has some of the most polluted air in
              Europe. Traffic and burning coal and wood for heating are big
              reasons. Our choices affect the air we breathe.
            </p>
          </article>
          <article className="card">
            <h3>🎓 Students can lead</h3>
            <p>
              Students are young and open to change. When we see our numbers
              and compare them with friends, it is easier to take the first
              step.
            </p>
          </article>
        </div>
      </section>

      {/* How the app works */}
      <section className="container section">
        <h2>How EcoStep works</h2>
        <ol className="steps">
          <li>
            <span className="step-number">1</span>
            <div>
              <h3>Answer 8 short questions</h3>
              <p>About transport, food, home energy, shopping and waste.</p>
            </div>
          </li>
          <li>
            <span className="step-number">2</span>
            <div>
              <h3>See your weekly footprint</h3>
              <p>In kg of CO2, split into categories, compared with the target of {WEEKLY_TARGET_KG} kg.</p>
            </div>
          </li>
          <li>
            <span className="step-number">3</span>
            <div>
              <h3>Get personal tips and compare</h3>
              <p>See which change saves the most, and the weekly average of all students.</p>
            </div>
          </li>
        </ol>
      </section>

      {/* Small live statistics */}
      <section className="container section">
        <div className="stats-row">
          <div className="stat">
            <span className="stat-number">{entries.length}</span>
            <span className="stat-label">footprints calculated</span>
          </div>
          <div className="stat">
            <span className="stat-number">{thisWeek ? thisWeek.average : 0} kg</span>
            <span className="stat-label">student average this week</span>
          </div>
          <div className="stat">
            <span className="stat-number">{WEEKLY_TARGET_KG} kg</span>
            <span className="stat-label">sustainable weekly target</span>
          </div>
        </div>
      </section>
    </>
  );
}
