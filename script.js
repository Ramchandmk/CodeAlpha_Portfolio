// ===============================
// Smooth Scroll Active Link Highlight
// ===============================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 60) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ===============================
// Mobile Menu Toggle (Optional)
// ===============================
const nav = document.querySelector("nav");
const navLinksContainer = document.querySelector(".nav-links");

const menuToggle = document.createElement("button");
menuToggle.textContent = "Menu";
menuToggle.classList.add("menu-toggle");
nav.prepend(menuToggle);

menuToggle.addEventListener("click", () => {
  navLinksContainer.classList.toggle("show");
});

// ===============================
// Scroll Animation (Optional)
// ===============================
const animateElements = document.querySelectorAll(".animate");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
    }
  });
}, {
  threshold: 0.1
});

animateElements.forEach((el) => observer.observe(el));
