const saved = localStorage.getItem("footprint");
const footprintText = document.getElementById("footprint-text");

if (saved === null) {
  footprintText.textContent =
    "You have no result yet. Use the calculator to get started.";
} else {
  // localStorage stores everything as a string, so convert to a number
  const footprint = Number(saved);
  footprintText.textContent = "Your weekly footprint: " + footprint + " kg CO2";

  let level = "";
  let tip = "";

  if (footprint <= levelLimits.hero) {
    level = "Eco Hero";
    tip = "Great job! Keep it up.";
  } else if (footprint <= levelLimits.onTheWay) {
    level = "On the Way";
    tip = "Try to use the bus or tram more often.";
  } else {
    level = "Needs Action";
    tip = "Try to walk or share a car, and eat less meat.";
  }

  document.getElementById("level-text").textContent = "Your level: " + level;
  document.getElementById("tip-text").textContent = tip;
}