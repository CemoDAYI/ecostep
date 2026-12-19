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
}

facultyFilter.addEventListener("change", showAverage);
showAverage();

const footprint = localStorage.getItem("footprint");
if(footprint == null){
  document.getElementById("you-text").textContent = "You have no result yet. Use the calculator to get started.";

}else{
  document.getElementById("you-text").textContent = "Your weekly footprint is: " + footprint + " kg CO2";
}