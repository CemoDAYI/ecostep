// General tips shown on the Tips page, grouped by category.
export const TIPS = {
  transport: [
    "Take the tram or bus to campus instead of driving alone.",
    "Share a car with classmates who live near you.",
    "Walk or cycle for trips shorter than 2 km.",
  ],
  food: [
    "Try a meat-free day (for example, 'Meatless Monday').",
    "Choose chicken instead of beef: beef produces much more CO2.",
    "Buy local and seasonal food from the market (pijaca).",
    "Plan your meals so you do not throw food away.",
  ],
  energy: [
    "Take shorter showers: 5 minutes is enough.",
    "Lower the heating by 1°C – it saves about 6% of heating energy.",
    "Turn off lights and unplug chargers when you leave the room.",
    "Avoid burning coal or trash at home: it also causes Sarajevo's winter smog.",
  ],
  shopping: [
    "Buy second-hand clothes or swap clothes with friends.",
    "Combine online orders into one delivery.",
    "Repair things before you replace them.",
  ],
  waste: [
    "Separate plastic, paper and glass for recycling.",
    "Carry a reusable water bottle and coffee cup.",
    "Say no to plastic bags when shopping.",
  ],
};

// Weekly challenges the user can tick on the Tips page.
// "saving" = approximate kg CO2 saved per week if the challenge is completed.
export const CHALLENGES = [
  { id: "tram3", text: "Use public transport instead of a car 3 times", saving: 5 },
  { id: "meatless2", text: "Have 2 meat-free days", saving: 4 },
  { id: "shower5", text: "Keep every shower under 5 minutes", saving: 3 },
  { id: "noNewClothes", text: "Buy no new clothes this week", saving: 10 },
  { id: "recycle", text: "Recycle all plastic and paper", saving: 1.5 },
  { id: "lights", text: "Turn off lights and devices every night", saving: 1 },
];
