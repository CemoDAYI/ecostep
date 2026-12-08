import { useState, useEffect } from "react";
import { TIPS, CHALLENGES } from "../data/tips.js";
import { CATEGORIES } from "../data/emissionFactors.js";
import { loadChallenges, saveChallenges } from "../utils/storage.js";
import { round1 } from "../utils/calculate.js";

export default function Tips() {
  // List of ids of the challenges the user has completed
  const [done, setDone] = useState(() => loadChallenges());

  // Save to localStorage every time the list changes
  useEffect(() => {
    saveChallenges(done);
  }, [done]);

  function toggleChallenge(id) {
    if (done.includes(id)) {
      setDone(done.filter((doneId) => doneId !== id)); // remove
    } else {
      setDone([...done, id]); // add
    }
  }

  const savedKg = round1(
    CHALLENGES.filter((c) => done.includes(c.id)).reduce((sum, c) => sum + c.saving, 0)
  );
  const progress = Math.round((done.length / CHALLENGES.length) * 100);

  return (
    <section className="container section">
      <h1>Tips & weekly challenges</h1>

      <h2>This week's challenges</h2>
      <p className="lead">Tick a challenge when you complete it.</p>

      <div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100" aria-label="Challenges completed">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p>
        <strong>{done.length} / {CHALLENGES.length}</strong> completed · You saved about{" "}
        <strong>{savedKg} kg CO2</strong> this week 🎉
      </p>

      <ul className="challenge-list">
        {CHALLENGES.map((challenge) => (
          <li key={challenge.id}>
            <label className={done.includes(challenge.id) ? "challenge done" : "challenge"}>
              <input
                type="checkbox"
                checked={done.includes(challenge.id)}
                onChange={() => toggleChallenge(challenge.id)}
              />
              <span>{challenge.text}</span>
              <span className="tip-saving">−{challenge.saving} kg</span>
            </label>
          </li>
        ))}
      </ul>

      <h2>Tips by category</h2>
      <div className="card-grid">
        {Object.keys(TIPS).map((key) => (
          <article className="card" key={key} style={{ borderTopColor: CATEGORIES[key].color }}>
            <h3>{CATEGORIES[key].icon} {CATEGORIES[key].label}</h3>
            <ul>
              {TIPS[key].map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
