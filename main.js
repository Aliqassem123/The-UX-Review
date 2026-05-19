let menu = document.getElementById("menu");
let links = document.getElementById("nav-content");
let layout = document.getElementById("layout");
let star = document.getElementsByClassName("fa-star");
let closeList = document.getElementById("close");



menu.addEventListener("click", function () {
  links.classList.remove("active");
  layout.classList.remove("active");
  for (let i = 0; i < star.length; i++) {
    star[i].style.display = "none";
  }
});

closeList.addEventListener("click", function () {
  links.classList.add("active");
  layout.classList.add("active");
  for (let i = 0; i < star.length; i++) {
    star[i].style.display = "block";
  }
});
