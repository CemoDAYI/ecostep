import { TRANSPORT, DIET, HEATING, OTHER, WEEKLY_TARGET_KG } from "../data/emissionFactors.js";

const TEAM = ["Metehan Mirza", "Cemal Çetin", "Yahya Tarık Tabağ"];

export default function About() {
  return (
    <section className="container section">
      <h1>About EcoStep</h1>

      <h2>Our mission</h2>
      <p>
        EcoStep is a social responsibility project. Our goal is to help students
        understand their impact on the climate and on the air in Sarajevo, and to
        make small, realistic changes every week.
      </p>

      <h2>Team</h2>
      <ul className="team">
        {TEAM.map((member) => (
          <li key={member} className="team-member">
            <span className="avatar" aria-hidden="true">
              {member.split(" ").map((part) => part[0]).join("")}
            </span>
            {member}
          </li>
        ))}
      </ul>

      <h2>How we calculate</h2>
      <p>
        Weekly footprint = transport + food + home energy + shopping + waste.
        The values below are approximate averages from public sources (UK DEFRA
        conversion factors, Scarborough et al. 2014 for food).
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th scope="col">Activity</th>
              <th scope="col">kg CO2</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(TRANSPORT).map((t) => (
              <tr key={t.label}><td>{t.label}</td><td>{t.kgPerKm} per km</td></tr>
            ))}
            {Object.values(DIET).map((d) => (
              <tr key={d.label}><td>Diet: {d.label}</td><td>{d.kgPerDay} per day</td></tr>
            ))}
            {Object.values(HEATING).map((h) => (
              <tr key={h.label}><td>Heating: {h.label}</td><td>{h.kgPerWeek} per week</td></tr>
            ))}
            <tr><td>Hot shower</td><td>{OTHER.showerKgPerMinute} per minute</td></tr>
            <tr><td>One new piece of clothing</td><td>{OTHER.clothingKgPerItem} per item</td></tr>
            <tr><td>One online delivery</td><td>{OTHER.deliveryKgPerOrder} per order</td></tr>
            <tr><td>Waste (without / with recycling)</td><td>{OTHER.wasteKgPerWeek} / {OTHER.wasteRecyclingKgPerWeek} per week</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small">
        Target: about 2 tonnes of CO2 per person per year ≈ {WEEKLY_TARGET_KG} kg per week.
        Data is stored only in your browser (localStorage).
      </p>

      <h2>Technologies</h2>
      <p>React (components, useState, useEffect), JavaScript, HTML, CSS, localStorage, Vite.</p>
    </section>
  );
}
