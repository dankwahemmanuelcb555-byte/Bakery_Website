document.documentElement.classList.add("js");

// Feature 1: mobile navigation menu toggle
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Feature 2: product filtering (products page only)
const filterButtons = document.querySelectorAll("[data-filter]");
const products = document.querySelectorAll(".product");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", b === button));
    products.forEach((product) => {
      product.hidden = filter !== "all" && product.dataset.category !== filter;
    });
  });
});

// Feature 3: form validation (products page only)
const form = document.querySelector("#order-form");

// Returns an error message, or an empty string if the field is fine
function getError(field) {
  const value = field.value.trim();
  if (value === "") return "Please fill in this field.";
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Enter an email like name@example.com.";
  }
  if (field.id === "message" && value.length < 10) {
    return "Please write at least 10 characters.";
  }
  return "";
}

function validateField(field) {
  const error = getError(field);
  document.querySelector("#" + field.id + "-error").textContent = error;
  field.setAttribute("aria-invalid", error !== "");
  return error === "";
}

if (form) {
  const fields = form.querySelectorAll("input, select, textarea");
  const status = document.querySelector("#form-status");

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      status.textContent = "";
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // there is no server to receive the form
    const invalid = [...fields].filter((field) => !validateField(field));
    if (invalid.length > 0) {
      status.textContent = "";
      invalid[0].focus();
      return;
    }
    form.reset();
    fields.forEach((field) => field.removeAttribute("aria-invalid"));
  });
}
