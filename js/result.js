const saved = localStorage.getItem("footprint");
const footprintText = document.getElementById("footprint-text");

if (saved === null) {
  footprintText.textContent =
    "You have no result yet. Use the calculator to get started.";
} else {
  // localStorage stores everything as a string, so convert to a number
  const footprint = Number(saved);
  footprintText.textContent = "Your weekly footprint: " + footprint + " kg CO2";

  // The calculator saves the category with the biggest share
  // (transport, food or flights). Older results do not have it.
  const biggest = localStorage.getItem("biggest");
  const personalTip =
    tipsByCategory[biggest] ||
    "Calculate again to get a tip for your biggest source of emissions.";

  let level = "";
  let tip = "";

  if (footprint <= levelLimits.hero) {
    level = "Eco Hero";
    tip = "Great job! Keep it up.";
  } else if (footprint <= levelLimits.onTheWay) {
    level = "On the Way";
    tip = personalTip;
  } else {
    level = "Needs Action";
    tip = personalTip;
  }

  document.getElementById("level-text").textContent = "Your level: " + level;
  document.getElementById("tip-text").textContent = tip;
}