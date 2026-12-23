const facultyFilter = document.getElementById("faculty-filter");

function showAverage(){
  const selected = facultyFilter.value;
  let students = communityFootprints;

  if(selected !== "all"){
    students = communityFootprints.filter(function(student){
      return student.faculty === selected;
    });
  }

  let sum = 0;
  for(let i = 0; i < students.length; i++){
    sum = sum + students[i].footprint;
  }
  const average = Math.round((sum / students.length) * 10) / 10;
  document.getElementById("average-text").textContent = "The average weekly footprint of students: " + average + " kg CO2";

  //Compare the user's result with the average
  const saved = localStorage.getItem("footprint");
  const youText = document.getElementById("you-text");

  if(saved === null){
    youText.textContent = "You have no result yet. Use the calculator to get started.";
    return;
  }
  const footprint =Number(saved);
  const difference = Math.round(Math.abs(footprint - average) * 10 ) / 10;
  let comparison = "the same as the average.";
  if(footprint < average){
    comparison = difference + " kg below the average.";
  }else if (footprint > average){
    comparison = difference + " kg above the average.";
  }
  youText.textContent = "Your weekly footprint is " + footprint + " kg CO2, " + comparison;
  
}
//Open the page with the student's own faculty
facultyFilter.value = localStorage.getItem("faculty") || "all";
facultyFilter.addEventListener("change", showAverage);
showAverage(); 
