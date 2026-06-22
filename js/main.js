// =========================
// DONATION POPUP
// =========================

window.onload = function () {
  const popup = document.getElementById("donationPopup");

  if (popup) {
    popup.style.display = "flex";
  }
};

function closePopup() {
  const popup = document.getElementById("donationPopup");

  if (popup) {
    popup.style.display = "none";
  }
}

// =========================
// PAYMENT METHOD SELECT
// =========================

const paymentCards = document.querySelectorAll(".payment-card");

paymentCards.forEach((card) => {
  card.addEventListener("click", () => {

    paymentCards.forEach((item) => {
      item.style.border = "1px solid #ddd";
      item.style.background = "#fff";
    });

    card.style.border = "2px solid #0F4C81";
    card.style.background = "#eef6ff";
  });
});

// =========================
// DONATE BUTTON
// =========================

const donateBtn = document.querySelector(".donate-btn");

if (donateBtn) {
  donateBtn.addEventListener("click", () => {

    alert(
      "Thank you for supporting Missing People Finder ❤️"
    );

    closePopup();
  });
}

// =========================
// REPORT FORM SUBMIT
// =========================

const reportForm = document.getElementById("reportForm");

if (reportForm) {

  reportForm.addEventListener("submit", function (e) {

    e.preventDefault();

    alert(
      "Missing person report submitted successfully."
    );

    reportForm.reset();

  });

}

// =========================
// CONTACT FORM SUBMIT
// =========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    alert(
      "Your message has been sent successfully."
    );

    contactForm.reset();

  });

}

// =========================
// NAVBAR ACTIVE LINK
// =========================

const currentPage =
  window.location.pathname.split("/").pop();

const navLinks =
  document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

  const href = link.getAttribute("href");

  if (href === currentPage) {

    link.style.color = "#0F4C81";
    link.style.fontWeight = "700";

  }

});

// =========================
// SMOOTH SCROLL
// =========================

document
  .querySelectorAll('a[href^="#"]')
  .forEach(anchor => {

    anchor.addEventListener("click", function (e) {

      e.preventDefault();

      const target =
        document.querySelector(
          this.getAttribute("href")
        );

      if (target) {

        target.scrollIntoView({
          behavior: "smooth"
        });

      }

    });

  });

// =========================
// SIMPLE ANIMATION ON SCROLL
// =========================

const revealElements =
  document.querySelectorAll(
    ".stat-card, .step, .contact-card"
  );

function revealOnScroll() {

  revealElements.forEach((element) => {

    const position =
      element.getBoundingClientRect().top;

    const screenHeight =
      window.innerHeight;

    if (position < screenHeight - 100) {

      element.style.opacity = "1";
      element.style.transform =
        "translateY(0px)";

    }

  });

}

revealElements.forEach((element) => {

  element.style.opacity = "0";
  element.style.transform =
    "translateY(30px)";
  element.style.transition =
    "all 0.6s ease";

});

window.addEventListener(
  "scroll",
  revealOnScroll
);

revealOnScroll();
// MOBILE MENU

// =========================
// MOBILE MENU
// =========================

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("navLinks");

if (menuToggle && mobileNav) {

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    menuToggle.classList.toggle("active");
    mobileNav.classList.toggle("active");
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      mobileNav.classList.remove("active");
    });
  });

  document.addEventListener("click", (e) => {
    if (
      window.innerWidth <= 768 &&
      !e.target.closest(".navbar")
    ) {
      menuToggle.classList.remove("active");
      mobileNav.classList.remove("active");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      menuToggle.classList.remove("active");
      mobileNav.classList.remove("active");
    }
  });

}