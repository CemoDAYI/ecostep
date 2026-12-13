const dayMs = 24 * 60 * 60 * 1000;
const thisWeek = Math.floor((Date.now() - 4 * dayMs) / (7 * dayMs));

if (localStorage.getItem("challengeWeek") != thisWeek) {
  localStorage.setItem("challengeWeek", thisWeek);
  localStorage.setItem("challengeCount", 0);
}

let count =
Number(localStorage.getItem("challengeCount"));
document.getElementById("done-text").textContent = "Times completed: " + count;

document.getElementById("done-button").addEventListener("click", function(){
  count = count +1;

  localStorage.setItem("challengeCount", count);
  document.getElementById("done-text").textContent = "Times completed: " + count;
});