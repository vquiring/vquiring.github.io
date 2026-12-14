document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("darkModeToggle");
  if (!toggle) return;

  const label = toggle.querySelector(".theme-toggle__label");

  function setTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
    toggle.setAttribute("aria-pressed", String(theme === "dark"));
    if (label) label.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  }

  setTheme(localStorage.getItem("theme") || "light");

  toggle.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-bs-theme");
    setTheme(currentTheme === "dark" ? "light" : "dark");
  });
});

    // Keep the footer year current
    const year = document.getElementById('year');
    if (year) {
        year.textContent = new Date().getFullYear();
    }

// For Accordion in Outreach page //
var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    /* Toggle between adding and removing the "active" class,
    to highlight the button that controls the panel */
    this.classList.toggle("active.accordion");

    /* Toggle between hiding and showing the active panel */
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}