// =========================
// LANGUAGE SWITCHER
// =========================

const languageSwitcher =
  document.getElementById(
    "languageSwitcher"
  );

// Load Saved Language

const savedLanguage =
  localStorage.getItem(
    "selectedLanguage"
  ) || "en";

if (languageSwitcher) {
  languageSwitcher.value =
    savedLanguage;
}

// Apply Language On Page Load

translatePage(savedLanguage);

// Language Change Event

if (languageSwitcher) {

  languageSwitcher.addEventListener(
    "change",
    function () {

      const selectedLanguage =
        this.value;

      localStorage.setItem(
        "selectedLanguage",
        selectedLanguage
      );

      translatePage(
        selectedLanguage
      );

    }
  );

}

// =========================
// TRANSLATE FUNCTION
// =========================

function translatePage(language) {

  const elements =
    document.querySelectorAll(
      "[data-en]"
    );

  elements.forEach((element) => {

    if (language === "ur") {

      element.innerHTML =
        element.getAttribute(
          "data-ur"
        );

      document.body.style.direction =
        "rtl";

      document.body.style.textAlign =
        "right";

    } else {

      element.innerHTML =
        element.getAttribute(
          "data-en"
        );

      document.body.style.direction =
        "ltr";

      document.body.style.textAlign =
        "left";

    }

  });

}

// =========================
// PLACEHOLDER TRANSLATION
// =========================

function updatePlaceholders(
  language
) {

  const placeholders =
    document.querySelectorAll(
      "[data-placeholder-en]"
    );

  placeholders.forEach((field) => {

    if (language === "ur") {

      field.placeholder =
        field.getAttribute(
          "data-placeholder-ur"
        );

    } else {

      field.placeholder =
        field.getAttribute(
          "data-placeholder-en"
        );

    }

  });

}

// =========================
// RE-RUN PLACEHOLDERS
// =========================

updatePlaceholders(
  savedLanguage
);

if (languageSwitcher) {

  languageSwitcher.addEventListener(
    "change",
    function () {

      updatePlaceholders(
        this.value
      );

    }
  );

}