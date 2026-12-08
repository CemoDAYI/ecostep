import {
  TRANSPORT,
  DIET,
  HEATING,
  OTHER,
  WEEKLY_TARGET_KG,
} from "../data/emissionFactors.js";

// Round a number to 1 decimal place, for example 12.345 -> 12.3
export function round1(value) {
  return Math.round(value * 10) / 10;
}

// Main function: takes the form answers and returns the weekly
// footprint in kg CO2 for each category and the total.
export function calculateFootprint(answers) {
  const transport =
    answers.kmPerDay * answers.daysPerWeek * TRANSPORT[answers.transportMode].kgPerKm;

  const food = DIET[answers.diet].kgPerDay * 7;

  const energy =
    HEATING[answers.heating].kgPerWeek +
    answers.showerMinutes * 7 * OTHER.showerKgPerMinute;

  // There are about 4.33 weeks in a month
  const shopping =
    (answers.clothesPerMonth * OTHER.clothingKgPerItem) / 4.33 +
    answers.ordersPerWeek * OTHER.deliveryKgPerOrder;

  const waste = answers.recycles
    ? OTHER.wasteRecyclingKgPerWeek
    : OTHER.wasteKgPerWeek;

  const total = transport + food + energy + shopping + waste;

  return {
    transport: round1(transport),
    food: round1(food),
    energy: round1(energy),
    shopping: round1(shopping),
    waste: round1(waste),
    total: round1(total),
  };
}

// Decide if a weekly total is low, medium or high.
export function getLevel(totalKg) {
  if (totalKg <= WEEKLY_TARGET_KG) {
    return { name: "Eco Hero", color: "#2f9e44", message: "Great job! You are at or below the sustainable target." };
  }
  if (totalKg <= WEEKLY_TARGET_KG * 2) {
    return { name: "On the Way", color: "#f59f00", message: "Not bad! A few small steps can bring you to the target." };
  }
  return { name: "Needs Action", color: "#e03131", message: "Your footprint is high. Start with the tips below – every step counts." };
}

// Personal tips: we look at the user's answers and estimate how much CO2
// each change would save per week. The biggest savings come first.
export function getPersonalTips(answers) {
  const tips = [];

  // Transport
  const weeklyKm = answers.kmPerDay * answers.daysPerWeek;
  if (answers.transportMode === "car" || answers.transportMode === "carpool") {
    const saving = weeklyKm * (TRANSPORT[answers.transportMode].kgPerKm - TRANSPORT.tram.kgPerKm);
    tips.push({ category: "transport", text: "Take the tram or bus to campus instead of the car.", saving });
  }
  if (answers.kmPerDay > 0 && answers.kmPerDay <= 4 && answers.transportMode !== "walk") {
    const saving = weeklyKm * TRANSPORT[answers.transportMode].kgPerKm;
    tips.push({ category: "transport", text: "Your trips are short – try walking or cycling.", saving });
  }

  // Food
  if (answers.diet === "meatHeavy") {
    const saving = (DIET.meatHeavy.kgPerDay - DIET.average.kgPerDay) * 7;
    tips.push({ category: "food", text: "Eat smaller meat portions and skip meat on some days.", saving });
  } else if (answers.diet === "average") {
    const saving = (DIET.average.kgPerDay - DIET.vegetarian.kgPerDay) * 2;
    tips.push({ category: "food", text: "Try 2 vegetarian days per week.", saving });
  }

  // Home energy
  if (answers.showerMinutes > 5) {
    const saving = (answers.showerMinutes - 5) * 7 * OTHER.showerKgPerMinute;
    tips.push({ category: "energy", text: "Keep your showers to 5 minutes.", saving });
  }
  const heatingSaving = HEATING[answers.heating].kgPerWeek * 0.06;
  tips.push({ category: "energy", text: "Lower the heating by 1°C.", saving: heatingSaving });

  // Shopping
  if (answers.clothesPerMonth > 1) {
    const saving = ((answers.clothesPerMonth / 2) * OTHER.clothingKgPerItem) / 4.33;
    tips.push({ category: "shopping", text: "Buy half as many new clothes, or buy second-hand.", saving });
  }
  if (answers.ordersPerWeek > 1) {
    const saving = (answers.ordersPerWeek - 1) * OTHER.deliveryKgPerOrder;
    tips.push({ category: "shopping", text: "Combine your online orders into one delivery.", saving });
  }

  // Waste
  if (!answers.recycles) {
    const saving = OTHER.wasteKgPerWeek - OTHER.wasteRecyclingKgPerWeek;
    tips.push({ category: "waste", text: "Start recycling plastic, paper and glass.", saving });
  }

  // Sort from the biggest saving to the smallest and keep the top 4
  return tips
    .map((tip) => ({ ...tip, saving: round1(tip.saving) }))
    .sort((a, b) => b.saving - a.saving)
    .slice(0, 4);
}
