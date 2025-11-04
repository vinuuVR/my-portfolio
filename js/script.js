window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 10) {
    navbar.classList.add("glass-effect");
  } else {
    navbar.classList.remove("glass-effect");
  }
});
