// Carbon factors (kg of CO2)

// per kilometer
const transportFactors = {
  car: 0.17,
  carpool: 0.07,
  bus: 0.1,
  tram: 0.03,
  walk: 0,
};

//per day
const dietFactors = {
  meat: 7.2,
  average: 5.6,
  vegetarian: 3.8,
  vegan: 2.9,
};
// Demo weekly footprints of other students (kg of CO2)
const communityFootprints = [
  { faculty: "engineering", footprint: 38 },
  { faculty: "engineering", footprint: 52 },
  { faculty: "engineering", footprint: 44 },
  { faculty: "business", footprint: 41 },
  { faculty: "business", footprint: 72 },
  { faculty: "arts", footprint: 65 },
  { faculty: "arts", footprint: 35 },
  { faculty: "education", footprint: 30 },
  { faculty: "education", footprint: 49 },
  { faculty: "law", footprint: 47 },
  { faculty: "law", footprint: 58 },
];
// Number of days in a week (used for weekly totals)
const DAYS_PER_WEEK = 7;
// Number of weeks in a year (used to turn yearly flights into weekly)
const WEEKS_PER_YEAR = 52;

// Level limits in kg CO2 per week.
// These are our own bands, based on the range of our model.
const levelLimits = {
  hero: 30,
  onTheWay: 50,
};

//per year (kg of CO2 for all flights in one year)
const flightFactors = {
  none: 0,
  occasional: 500,
  regular: 1200,
  frequent: 2500,
};