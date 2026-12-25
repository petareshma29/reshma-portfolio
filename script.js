
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

// Mobile menu
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

// Navigation links
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || !targetId.startsWith("#")) return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      history.replaceState(null, "", targetId);
    }

    if (nav) nav.classList.remove("open");

    if (menuButton) {
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
});

// Highlight active section
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    },
    {
      rootMargin: "-20% 0px -65% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

// Falling petals
const petalLayer = document.querySelector(".petal-layer");
const petalSymbols = ["✿", "·", "✧", "❀"];

if (petalLayer) {
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement("span");

    petal.textContent = petalSymbols[i % petalSymbols.length];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDelay = `${Math.random() * 14}s`;
    petal.style.animationDuration = `${12 + Math.random() * 12}s`;

    petalLayer.appendChild(petal);
  }
}

// Footer year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
