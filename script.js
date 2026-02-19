// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Skill Animation
const fills = document.querySelectorAll(".fill");

window.addEventListener("scroll", () => {
  fills.forEach(fill => {
    fill.style.width = fill.classList.contains("html") ? "90%" :
                       fill.classList.contains("css") ? "85%" :
                       fill.classList.contains("js") ? "75%" :
                       "80%";
  });
});
