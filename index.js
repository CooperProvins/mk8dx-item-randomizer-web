function buttonClick(element) {
  if (element.id === "teamButton"){
    showGrid(4);
    element.classList.add("selected");
    document.getElementById("soloButton").classList.remove("selected");
  }
  else if (element.id === "soloButton"){
    showGrid(2);
    element.classList.add("selected");
    document.getElementById("teamButton").classList.remove("selected");
  }
}

function showGrid(maxRandom) {
  var text = "";

  for (let i = 0; i < 3; i++){
    for (let j = 0; j < 6; j++){
      text += Math.floor(Math.random()*maxRandom) + ", ";
    }
    text += "\n";
  }
  for (let i = 0; i < 4; i++){
      text += Math.floor(Math.random()*maxRandom) + ", ";
  }
  text = text.slice(0, -2);

  if (document.getElementById("textGrid") === null){
    var textGrid = document.createElement("p");
    textGrid.id = "textGrid";
    textGrid.textContent = text;
    textGrid.classList.add("roundedContainer");
    document.getElementById("mainContent").appendChild(textGrid);
  }
  else {
    document.getElementById("textGrid").textContent = text;
  }
}
