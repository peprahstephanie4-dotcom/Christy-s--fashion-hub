// Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

// Display the current year in the footer.
document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Client-side form validation (demo only; no message is sent to a business).
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const feedback = document.querySelector("#form-feedback");
  const fields = [
    { input: document.querySelector("#full-name"), error: document.querySelector("#name-error"), message: "Please enter your name (at least 2 characters)." },
    { input: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
    { input: document.querySelector("#interest"), error: document.querySelector("#interest-error"), message: "Please choose a category." },
    { input: document.querySelector("#message"), error: document.querySelector("#message-error"), message: "Please write a message of at least 10 characters." }
  ];

  function validateField(field) {
    const value = field.input.value.trim();
    let valid = field.input.checkValidity();

    if (field.input.type === "text") valid = value.length >= 2;
    if (field.input.tagName === "TEXTAREA") valid = value.length >= 10;

    const wrapper = field.input.closest(".form-field");
    wrapper.classList.toggle("has-error", !valid);
    field.error.textContent = valid ? "" : field.message;
    field.input.setAttribute("aria-invalid", String(!valid));
    return valid;
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => validateField(field));
    field.input.addEventListener("change", () => validateField(field));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const allValid = fields.map(validateField).every(Boolean);

    if (!allValid) {
      feedback.textContent = "Please correct the highlighted fields and try again.";
      feedback.className = "form-feedback error";
      fields.find((field) => !validateField(field))?.input.focus();
      return;
    }

    feedback.textContent = "Thank you! Your enquiry has passed the demo validation.";
    feedback.className = "form-feedback success";
    contactForm.reset();
    fields.forEach((field) => {
      field.input.setAttribute("aria-invalid", "false");
      field.input.closest(".form-field").classList.remove("has-error");
      field.error.textContent = "";
    });
  });
}
