import { useState } from "react";
import { TRANSPORT, DIET, HEATING, FACULTIES } from "../data/emissionFactors.js";

// Starting values of the form
const EMPTY_FORM = {
  name: "",
  faculty: FACULTIES[0],
  transportMode: "tram",
  kmPerDay: 10,
  daysPerWeek: 5,
  diet: "average",
  heating: "district",
  showerMinutes: 8,
  clothesPerMonth: 1,
  ordersPerWeek: 1,
  recycles: false,
};

export default function Calculator({ onCalculate }) {
  // One state object keeps all answers of the form
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // One function handles every input: it uses the input's "name" attribute
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    let newValue = value;
    if (type === "checkbox") newValue = checked;
    if (type === "number" || type === "range") newValue = Number(value);
    setForm({ ...form, [name]: newValue });
  }

  // Check the numbers before calculating
  function validate() {
    const newErrors = {};
    if (form.kmPerDay < 0 || form.kmPerDay > 300) {
      newErrors.kmPerDay = "Please enter a distance between 0 and 300 km.";
    }
    if (form.showerMinutes < 0 || form.showerMinutes > 60) {
      newErrors.showerMinutes = "Please enter between 0 and 60 minutes.";
    }
    if (form.clothesPerMonth < 0 || form.clothesPerMonth > 50) {
      newErrors.clothesPerMonth = "Please enter a number between 0 and 50.";
    }
    if (form.ordersPerWeek < 0 || form.ordersPerWeek > 30) {
      newErrors.ordersPerWeek = "Please enter a number between 0 and 30.";
    }
    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      onCalculate(form);
    }
  }

  return (
    <section className="container section">
      <h1>Carbon footprint calculator</h1>
      <p className="lead">Answer the questions about a normal week. It takes about 1 minute.</p>

      <form className="calc-form" onSubmit={handleSubmit} noValidate>
        {/* 1. About you */}
        <fieldset>
          <legend>👤 About you</legend>
          <div className="field-row">
            <div className="field">
              <label htmlFor="name">Nickname (optional)</label>
              <input id="name" name="name" type="text" maxLength={20} value={form.name} onChange={handleChange} placeholder="e.g. Cemal" />
            </div>
            <div className="field">
              <label htmlFor="faculty">Faculty</label>
              <select id="faculty" name="faculty" value={form.faculty} onChange={handleChange}>
                {FACULTIES.map((faculty) => (
                  <option key={faculty} value={faculty}>{faculty}</option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        {/* 2. Transport */}
        <fieldset>
          <legend>🚌 Transport</legend>
          <div className="field">
            <label htmlFor="transportMode">How do you usually travel to campus?</label>
            <select id="transportMode" name="transportMode" value={form.transportMode} onChange={handleChange}>
              {Object.entries(TRANSPORT).map(([key, option]) => (
                <option key={key} value={key}>{option.label}</option>
              ))}
            </select>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="kmPerDay">Kilometres per day (there and back)</label>
              <input id="kmPerDay" name="kmPerDay" type="number" min="0" max="300" value={form.kmPerDay} onChange={handleChange} aria-describedby="kmPerDay-error" />
              {errors.kmPerDay && <p className="error" id="kmPerDay-error">{errors.kmPerDay}</p>}
            </div>
            <div className="field">
              <label htmlFor="daysPerWeek">Days per week: <strong>{form.daysPerWeek}</strong></label>
              <input id="daysPerWeek" name="daysPerWeek" type="range" min="0" max="7" value={form.daysPerWeek} onChange={handleChange} />
            </div>
          </div>
        </fieldset>

        {/* 3. Food */}
        <fieldset>
          <legend>🍽️ Food</legend>
          <p className="field-question">Which describes your diet best?</p>
          <div className="radio-group">
            {Object.entries(DIET).map(([key, option]) => (
              <label key={key} className={form.diet === key ? "radio-card selected" : "radio-card"}>
                <input type="radio" name="diet" value={key} checked={form.diet === key} onChange={handleChange} />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* 4. Home energy */}
        <fieldset>
          <legend>🔥 Home energy</legend>
          <div className="field-row">
            <div className="field">
              <label htmlFor="heating">How is your home heated?</label>
              <select id="heating" name="heating" value={form.heating} onChange={handleChange}>
                {Object.entries(HEATING).map(([key, option]) => (
                  <option key={key} value={key}>{option.label}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="showerMinutes">Minutes in the shower per day</label>
              <input id="showerMinutes" name="showerMinutes" type="number" min="0" max="60" value={form.showerMinutes} onChange={handleChange} aria-describedby="showerMinutes-error" />
              {errors.showerMinutes && <p className="error" id="showerMinutes-error">{errors.showerMinutes}</p>}
            </div>
          </div>
        </fieldset>

        {/* 5. Shopping and waste */}
        <fieldset>
          <legend>🛍️ Shopping and waste</legend>
          <div className="field-row">
            <div className="field">
              <label htmlFor="clothesPerMonth">New clothes bought per month</label>
              <input id="clothesPerMonth" name="clothesPerMonth" type="number" min="0" max="50" value={form.clothesPerMonth} onChange={handleChange} aria-describedby="clothesPerMonth-error" />
              {errors.clothesPerMonth && <p className="error" id="clothesPerMonth-error">{errors.clothesPerMonth}</p>}
            </div>
            <div className="field">
              <label htmlFor="ordersPerWeek">Online orders per week</label>
              <input id="ordersPerWeek" name="ordersPerWeek" type="number" min="0" max="30" value={form.ordersPerWeek} onChange={handleChange} aria-describedby="ordersPerWeek-error" />
              {errors.ordersPerWeek && <p className="error" id="ordersPerWeek-error">{errors.ordersPerWeek}</p>}
            </div>
          </div>
          <label className="checkbox">
            <input type="checkbox" name="recycles" checked={form.recycles} onChange={handleChange} />
            I recycle plastic, paper and glass
          </label>
        </fieldset>

        <div className="form-buttons">
          <button type="button" className="btn btn-light" onClick={() => { setForm(EMPTY_FORM); setErrors({}); }}>
            Reset
          </button>
          <button type="submit" className="btn btn-primary">Calculate</button>
        </div>
      </form>
    </section>
  );
}
