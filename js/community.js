let sum = 0;

for (let i = 0; i < communityFootprints.length; i++) {
  sum = sum + communityFootprints[i];
}

const average = Math.round((sum / communityFootprints.length) * 10) / 10;
document.getElementById("average-text").textContent =
  "Average weekly footprint of students: " + average + " kg CO2";

const footprint = localStorage.getItem("footprint");
document.getElementById("you-text").textContent =
  "Your weekly footprint: " + footprint + " kg CO2";