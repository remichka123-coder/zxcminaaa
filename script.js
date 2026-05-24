const moveBtn = document.getElementById("moveBtn");

moveBtn.addEventListener("mouseover", () => {

  const x = Math.random() * 250 - 120;
  const y = Math.random() * 200 - 100;

  moveBtn.style.transform =
  `translate(${x}px, ${y}px)`;

});

moveBtn.addEventListener("click", () => {

  document.getElementById("mainScreen").style.display = "none";

  document.getElementById("angryScreen").style.display = "block";

});

function showLove(){

  document.getElementById("mainScreen").style.display = "none";

  document.getElementById("loveScreen").style.display = "block";

}

function goBack(){

  document.getElementById("angryScreen").style.display = "none";

  document.getElementById("mainScreen").style.display = "block";

}

function openNextPage(){

  document.getElementById("loveScreen").style.display = "none";

  document.getElementById("nextPage").style.display = "block";

}
function openMessage(){

  window.location.href = "message.html";

}

function openHug(){

  window.location.href = "hug.html";

}

function openKiss(){

  window.location.href = "heart.html";

}