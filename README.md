# 🌱 EcoStep – Student Carbon Footprint Tracker

**CS412 Web Application Development – Final Project (Fall 2026)**
International University of Sarajevo

Team: Metehan Mirza · Cemal Çetin · Yahya Tarık Tabağ

## The problem

Everyday choices – how we travel, what we eat, how we heat our homes – produce CO2.
Most students do not know how big their own footprint is. In Sarajevo the problem is also
visible every winter: traffic and burning coal and wood for heating make the air some of the
most polluted in Europe.

## Our solution

EcoStep is a web app where students:

1. **Calculate** their weekly carbon footprint (kg CO2) with 8 short questions.
2. **See** where it comes from: transport, food, home energy, shopping, waste.
3. **Get personal tips**, sorted by how much CO2 each change saves.
4. **Compare** with other students: weekly average, faculty ranking, their own history.
5. **Complete weekly challenges** and see how much CO2 they saved.

## Social responsibility

- Raises awareness about climate change and Sarajevo's air pollution.
- Turns a big problem into small, realistic weekly steps.
- Uses friendly comparison between students and faculties to motivate change.

## Technologies

- **React 19** – components, props, `useState`, `useEffect`
- **JavaScript (ES6+)** – modules, arrow functions, `map`, `filter`, `reduce`, spread operator
- **HTML5** – semantic elements (`header`, `nav`, `main`, `section`, `article`, `fieldset`), forms
- **CSS3** – variables, Flexbox, Grid, responsive design with media queries
- **localStorage** – data stays in the browser after refresh
- **Vite** – development server and build tool

Accessibility: labels for every input, skip link, `aria-current`, `aria-expanded`,
keyboard focus outline, good colour contrast.

## How to run

Requirements: [Node.js](https://nodejs.org) (version 20 or newer).

```bash
npm install     # install dependencies (only the first time)
npm run dev     # start the app, then open http://localhost:5173
npm run build   # make the production version in the dist folder
```

## Project structure

```
src/
├── main.jsx              # starting point, renders <App />
├── App.jsx               # main component: page switching and saved entries
├── index.css             # all styles
├── components/
│   ├── Navbar.jsx        # top menu (mobile menu too)
│   ├── Footer.jsx
│   └── BarChart.jsx      # bar chart made with HTML/CSS
├── pages/
│   ├── Home.jsx          # problem, how it works, live stats
│   ├── Calculator.jsx    # the form + validation
│   ├── Result.jsx        # total, level, chart, personal tips
│   ├── Community.jsx     # weekly averages, faculty ranking, history
│   ├── Tips.jsx          # weekly challenges + tips
│   └── About.jsx         # mission, team, how we calculate
├── data/
│   ├── emissionFactors.js  # kg CO2 values for each activity
│   ├── tips.js             # tips and challenges
│   └── demoEntries.js      # example students for the first visit
└── utils/
    ├── calculate.js      # footprint formula, level, personal tips
    ├── stats.js          # weekly and faculty averages
    └── storage.js        # localStorage helpers
```

## How the footprint is calculated

```
weekly total = transport + food + home energy + shopping + waste

transport   = km per day × days per week × factor of the vehicle
food        = diet factor per day × 7
home energy = heating per week + shower minutes × 7 × 0.15
shopping    = clothes per month × 10 / 4.33 + online orders × 0.5
waste       = 3 kg (or 1.5 kg if the student recycles)
```

Factors are approximate values from UK DEFRA conversion factors and Scarborough et al. (2014).
The sustainable target is about 2 tonnes CO2 per year ≈ **38 kg per week**.

## Future work

- A real backend and database (e.g. Node.js + MongoDB) so all students share one average.
- Student login with the university email.
- Live Sarajevo air quality data from a public API.
