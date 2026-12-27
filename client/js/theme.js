const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

themeButton.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-bs-theme");
  const theme = current === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme);
  applyTheme(theme);
});

applyTheme(localStorage.getItem("theme") || "dark");
