// Gaming Fort - script.js
// Handles the mobile nav menu and the contact form check

// Mobile navigation toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}

// Allow the categories dropdown to open on tap for mobile
const dropdown = document.querySelector(".dropdown");
if (dropdown && window.innerWidth <= 650) {
  const dropdownLink = dropdown.querySelector("a");
  dropdownLink.addEventListener("click", function (e) {
    if (!dropdown.classList.contains("open")) {
      e.preventDefault();
      dropdown.classList.add("open");
    }
  });
}

// Set the current year in the footer automatically
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Basic contact form validation
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");

    // check name
    if (nameInput.value.trim() === "") {
      nameError.style.display = "block";
      isValid = false;
    } else {
      nameError.style.display = "none";
    }

    // check email with a simple pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.style.display = "block";
      isValid = false;
    } else {
      emailError.style.display = "none";
    }

    // check message length
    if (messageInput.value.trim().length < 10) {
      messageError.style.display = "block";
      isValid = false;
    } else {
      messageError.style.display = "none";
    }

    const formMessage = document.getElementById("form-message");

    if (isValid) {
      formMessage.style.color = "#00c896";
      formMessage.textContent =
        "Thanks! Your message has been sent (demo only, not actually submitted).";
      formMessage.style.display = "block";
      contactForm.reset();
    } else {
      formMessage.style.color = "#ff6666";
      formMessage.textContent =
        "Please fix the errors above before submitting.";
      formMessage.style.display = "block";
    }
  });
}
