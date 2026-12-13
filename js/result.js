const footprint = localStorage.getItem("footprint");

document.getElementById("footprint-text").textContent =
  "Your weekly footprint: " + footprint + " kg CO2";

  let level = "";
  let tip = "";

if (footprint <= 38) {
  level = "Eco Hero";
  tip = "Great job! Keep it up.";
} else if (footprint <= 76) {
  level = "On the Way";
  tip = "Try to use the bus or tram more often.";
} else {
  level = "Needs Action";
  tip = "Try to walk or share a car, and eat less meat.";
}

document.getElementById("level-text").textContent = "Your level: " + level;
document.getElementById("tip-text").textContent = tip;