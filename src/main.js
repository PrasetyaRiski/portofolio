import "./input.css";

const htmlElement = document.documentElement;
const menuButton = document.querySelector("#menu-button");
const mobileMenu = document.querySelector("#mobile-menu");
const themeToggle = document.querySelector("#theme-toggle");
const sunIcon = document.querySelector("#theme-icon-sun");
const moonIcon = document.querySelector("#theme-icon-moon");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const backToTopButton = document.querySelector("#back-to-top");
const currentYear = document.querySelector("#current-year");

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function setTheme(theme) {
  const isDark = theme === "dark";
  htmlElement.classList.toggle("dark", isDark);
  sunIcon.classList.toggle("hidden", !isDark);
  moonIcon.classList.toggle("hidden", isDark);
  localStorage.setItem("theme", theme);
}

setTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const newTheme = htmlElement.classList.contains("dark") ? "light" : "dark";
  setTheme(newTheme);
});

menuButton.addEventListener("click", () => {
  const isOpen = !mobileMenu.classList.contains("hidden");
  mobileMenu.classList.toggle("hidden");
  menuButton.setAttribute("aria-expanded", String(!isOpen));
});

document.querySelectorAll("#mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const isMatch = selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.classList.toggle("is-hidden", !isMatch);
    });
  });
});

function showError(fieldName, message) {
  const errorElement = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorElement) {
    errorElement.textContent = message;
  }
}

function clearErrors() {
  document.querySelectorAll(".error-message").forEach((element) => {
    element.textContent = "";
  });

  formStatus.classList.add("hidden");
  formStatus.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim();
  const message = String(formData.get("message")).trim();

  let isValid = true;

  if (name.length < 2) {
    showError("name", "Nama minimal terdiri dari 2 karakter.");
    isValid = false;
  }

  if (!isValidEmail(email)) {
    showError("email", "Masukkan alamat email yang valid.");
    isValid = false;
  }

  if (message.length < 10) {
    showError("message", "Pesan minimal terdiri dari 10 karakter.");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  formStatus.textContent = "Pesan berhasil disiapkan. Silakan hubungi Prasetya melalui email atau media sosial yang tersedia.";
  formStatus.classList.remove("hidden");
  contactForm.reset();
});

window.addEventListener("scroll", () => {
  const shouldShowButton = window.scrollY > 500;
  backToTopButton.classList.toggle("hidden", !shouldShowButton);
});

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

currentYear.textContent = new Date().getFullYear();
