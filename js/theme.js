// =========================
// DARK / LIGHT MODE
// =========================

const themeToggle =
  document.getElementById("themeToggle");

// Saved Theme Load

const savedTheme =
  localStorage.getItem("theme");

if (savedTheme === "dark") {

  document.body.classList.add("dark");

  if (themeToggle) {
    themeToggle.innerHTML =
      '<i class="fa-solid fa-sun"></i>';
  }

}

// Toggle Theme

if (themeToggle) {

  themeToggle.addEventListener(
    "click",
    () => {

      document.body.classList.toggle(
        "dark"
      );

      if (
        document.body.classList.contains(
          "dark"
        )
      ) {

        localStorage.setItem(
          "theme",
          "dark"
        );

        themeToggle.innerHTML =
          '<i class="fa-solid fa-sun"></i>';

      } else {

        localStorage.setItem(
          "theme",
          "light"
        );

        themeToggle.innerHTML =
          '<i class="fa-solid fa-moon"></i>';

      }

    }
  );

}

// =========================
// SYSTEM THEME DETECT
// =========================

if (!savedTheme) {

  if (
    window.matchMedia &&
    window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
  ) {

    document.body.classList.add(
      "dark"
    );

    localStorage.setItem(
      "theme",
      "dark"
    );

    if (themeToggle) {

      themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

  }

}

// =========================
// LISTEN SYSTEM CHANGES
// =========================

window
  .matchMedia(
    "(prefers-color-scheme: dark)"
  )
  .addEventListener(
    "change",
    event => {

      if (
        !localStorage.getItem("theme")
      ) {

        if (event.matches) {

          document.body.classList.add(
            "dark"
          );

        } else {

          document.body.classList.remove(
            "dark"
          );

        }

      }

    }
  );