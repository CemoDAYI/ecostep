const form = document.getElementById("calc-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const km = Number(document.getElementById("km").value);
  const days = Number(document.getElementById("days").value);
  const transport = document.getElementById("transport").value;
  const diet = document.getElementById("diet").value;
  const flights = document.getElementById("flights").value;
  const faculty = document.getElementById("faculty").value;

  const transportTotal = km * days * transportFactors[transport];
  const foodTotal = dietFactors[diet] * DAYS_PER_WEEK;
  const flightTotal = flightFactors[flights] / WEEKS_PER_YEAR;
  const total = transportTotal + foodTotal + flightTotal;

  // Find the category with the biggest share of the footprint.
  // A vegan cannot eat less meat, so food is skipped for vegans.
  const shares = {
    transport: transportTotal,
    food: diet === "vegan" ? 0 : foodTotal,
    flights: flightTotal,
  };
  let biggest = "transport";
  for (const category in shares) {
    if (shares[category] > shares[biggest]) {
      biggest = category;
    }
  }

  const rounded = Math.round(total * 10) / 10;
  localStorage.setItem("footprint", rounded);
  localStorage.setItem("faculty", faculty);
  localStorage.setItem("biggest", biggest);
  window.location.href = "result.html";
});