const menu = document.getElementById("menu");
const nav = document.querySelector("nav");
const views = [...document.querySelectorAll("header, section")];
const form = document.getElementById("form");
const classList = document.getElementById("classList");

// Phone menu
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));

// Show only the chosen section
function showPage() {
  let id = location.hash.slice(1);
  if (!views.some((view) => view.id === id)) id = "home";

  views.forEach((view) => {
    const isWelcome = id === "home" && view.id === "home-more";
    view.hidden = view.id !== id && !isWelcome;
  });

  setMenu(false);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showPage);
showPage();

// Class dropdown
for (let i = 1; i <= 8; i++) {
  classList.add(new Option("Class " + i));
}

// Enquiry message
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;
  document.getElementById("output").textContent =
    `Copy this and send it to the centre (it has not been sent): "Hello, I am ${name}. ` +
    `I want to ask about ${classList.value}. ${message}"`;
});