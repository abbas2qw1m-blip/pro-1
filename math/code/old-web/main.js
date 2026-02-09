  //
  document.getElementById("about").onclick = function () {
  document.getElementById("hov").scrollIntoView({
    behavior: "smooth"
  });
};

//
document.getElementById("home").onclick = function () {
  document.getElementById("hero").scrollIntoView({
    behavior: "smooth"
  });
};
// 
document.getElementById("btn-info").onclick = function () {
  document.getElementById("info-title").scrollIntoView({
    behavior: "smooth"
  });
};
// 
const menuIcon = document.getElementById("menu-icon");
const navList = document.querySelector("nav ul");

menuIcon.addEventListener("click", () => {
  navList.classList.toggle("active");
});
