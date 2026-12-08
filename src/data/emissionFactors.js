// Emission factors: how many kg of CO2 one activity produces.
// These are APPROXIMATE values for a student project, based on public sources:
// - Transport: UK DEFRA greenhouse gas conversion factors (per passenger km)
// - Food: Scarborough et al. (2014), "Dietary greenhouse gas emissions of
//   meat-eaters, fish-eaters, vegetarians and vegans in the UK"
// - Electricity: Bosnia and Herzegovina's grid is mostly coal, so we use a high
//   factor of about 0.9 kg CO2 per kWh.

// kg CO2 for each kilometre travelled by one person
export const TRANSPORT = {
  car: { label: "Car (alone)", kgPerKm: 0.17 },
  carpool: { label: "Car (shared with friends)", kgPerKm: 0.07 },
  bus: { label: "Bus", kgPerKm: 0.1 },
  tram: { label: "Tram / trolleybus", kgPerKm: 0.03 },
  walk: { label: "Walking / bicycle", kgPerKm: 0 },
};

// kg CO2 per DAY for each type of diet
export const DIET = {
  meatHeavy: { label: "Meat every day, large portions", kgPerDay: 7.2 },
  average: { label: "Meat some days", kgPerDay: 5.6 },
  vegetarian: { label: "Vegetarian", kgPerDay: 3.8 },
  vegan: { label: "Vegan", kgPerDay: 2.9 },
};

// kg CO2 per WEEK for one person's share of home heating (winter estimate)
export const HEATING = {
  coalWood: { label: "Coal or wood stove", kgPerWeek: 35 },
  electric: { label: "Electric heater", kgPerWeek: 30 },
  gas: { label: "Natural gas", kgPerWeek: 20 },
  district: { label: "Central city heating (Toplane)", kgPerWeek: 15 },
  dorm: { label: "Dorm / I don't pay for heating", kgPerWeek: 10 },
};

// Other factors
export const OTHER = {
  // A hot shower uses an electric water heater: about 0.15 kg CO2 per minute
  showerKgPerMinute: 0.15,
  // Producing one new piece of clothing: about 10 kg CO2 on average
  clothingKgPerItem: 10,
  // One online order delivered to your door: about 0.5 kg CO2
  deliveryKgPerOrder: 0.5,
  // Weekly waste per person
  wasteKgPerWeek: 3,
  wasteRecyclingKgPerWeek: 1.5,
};

// A sustainable goal is about 2 tonnes of CO2 per person per YEAR.
// 2000 kg / 52 weeks = about 38 kg per week.
export const WEEKLY_TARGET_KG = 38;

// Names and colours of the categories shown in charts
export const CATEGORIES = {
  transport: { label: "Transport", color: "#4dabf7", icon: "🚌" },
  food: { label: "Food", color: "#ffa94d", icon: "🍽️" },
  energy: { label: "Home energy", color: "#ff6b6b", icon: "🔥" },
  shopping: { label: "Shopping", color: "#b197fc", icon: "🛍️" },
  waste: { label: "Waste", color: "#69db7c", icon: "♻️" },
};

export const FACULTIES = [
  "Engineering and Natural Sciences",
  "Business and Administration",
  "Arts and Social Sciences",
  "Education",
  "Law",
];
