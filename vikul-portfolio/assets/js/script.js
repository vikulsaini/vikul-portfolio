/* ================= TYPING EFFECT ================= */
/* ================= NAVBAR TOGGLE ================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

/* Close menu on link click (mobile) */
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

const roles = [
  "Full Stack Web Developer",
  "Frontend UI Engineer",
  "JavaScript Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
const typingEl = document.getElementById("typing");

function type() {
  if (!typingEl) return;

  if (charIndex < roles[roleIndex].length) {
    typingEl.textContent += roles[roleIndex][charIndex];
    charIndex++;
    setTimeout(type, 80);
  } else {
    setTimeout(erase, 1200);
  }
}

function erase() {
  if (charIndex > 0) {
    typingEl.textContent = roles[roleIndex].slice(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 40);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 300);
  }
}

document.addEventListener("DOMContentLoaded", type);


/* ================= CURSOR GLOW ================= */

const glow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", (e) => {
  if (!glow) return;
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});


/* ================= THEME TOGGLE ================= */

const toggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");
if (savedTheme) body.dataset.theme = savedTheme;

if (toggle) {
  toggle.textContent = body.dataset.theme === "dark" ? "🌙" : "☀️";

  toggle.addEventListener("click", () => {
    body.dataset.theme =
      body.dataset.theme === "dark" ? "light" : "dark";

    localStorage.setItem("theme", body.dataset.theme);

    toggle.textContent =
      body.dataset.theme === "dark" ? "🌙" : "☀️";
  });
}


/* ================= HERO STATS COUNTER ================= */

const counters = document.querySelectorAll(".hero-stats h3");

counters.forEach(counter => {
  const update = () => {
    const target = +counter.getAttribute("data-count");
    const current = +counter.innerText;
    const increment = Math.ceil(target / 40);

    if (current < target) {
      counter.innerText = current + increment;
      setTimeout(update, 50);
    } else {
      counter.innerText = target;
    }
  };
  update();
});


/* ================= SKILLS ANIMATION ================= */

/* ================= SKILLS ANIMATION WITH PERCENT ================= */

const skillBars = document.querySelectorAll(".skill-progress");

skillBars.forEach(bar => {
  const percentText = bar
    .closest(".skill-card")
    .querySelector(".skill-percent");

  const target = +bar.getAttribute("data-progress");
  let current = 0;

  const animate = () => {
    if (current <= target) {
      bar.style.width = current + "%";
      percentText.textContent = current + "%";
      current++;
      requestAnimationFrame(animate);
    }
  };

  animate();
});

/* ================= SCROLL REVEAL LOGIC ================= */

const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
