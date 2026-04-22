const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
  if(inputBox.value === ''){
    alert("You must write something!");
  }else{
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
    inputBox.value = "";
    saveData()   //saveData qe e beme per te ruajtur te dhenat ne browser, sa here qe te shtojme nje task te ri e ruan
}

listContainer.addEventListener("click", function(e){
  if(e.target.tagName === "LI"){  // kontrollojme nese kemi klikuaar ne nje liste qe kemi krijuar
    e.target.classList.toggle("check"); // nese po e vendosim checked
    saveData()
  }
  else if(e.target.tagName === "SPAN"){ // nese kemi klikuar ne "Span" ndryshe X 
    e.target.parentElement.remove();  // atehere e heqim
    saveData()
  }
}, false);

function saveData(){
  localStorage.setItem("data", listContainer.innerHTML);
}
function showTask(){
  listContainer.innerHTML = localStorage.getItem("data");
}
showTask();