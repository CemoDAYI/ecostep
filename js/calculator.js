const form = document.getElementById("calc-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const km = Number(document.getElementById("km").value);
  const days = Number(document.getElementById("days").value);
  const transport = document.getElementById("transport").value;
  const diet = document.getElementById("diet").value;
  const flights = document.getElementById("flights").value;

  const transportTotal = km * days * transportFactors[transport];
  const foodTotal = dietFactors[diet] * DAYS_PER_WEEK;
  const flightTotal = flightFactors[flights] / WEEKS_PER_YEAR;
  const total = transportTotal + foodTotal + flightTotal;

  const rounded = Math.round(total * 10) / 10;
   localStorage.setItem("footprint", rounded);
   window.location.href = "result.html";
});
