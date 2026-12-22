
// =====================================
// THEME TOGGLE
// =====================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
} else if (savedTheme === "light") {
    document.documentElement.removeAttribute("data-theme");
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.documentElement.setAttribute("data-theme", "dark");
}

function updateThemeIcon() {

    const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";

    themeIcon.textContent = isDark ? "LIGHT" : "DARK";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

}

updateThemeIcon();

themeToggle.addEventListener("click", () => {

    const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";

    if (isDark) {

        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("portfolio-theme", "light");

    } else {

        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("portfolio-theme", "dark");

    }

    updateThemeIcon();

});


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// Close menu after clicking navigation links

const navItems = navLinks.querySelectorAll("a");

navItems.forEach((item) => {

    item.addEventListener("click", closeMenu);

});


// Close menu with Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// =====================================
// SCROLL REVEAL
// =====================================

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const revealElements = document.querySelectorAll(".reveal");

if (prefersReducedMotion) {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

} else {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach((element) => {

        observer.observe(element);

    });

}


// =====================================
// CLOSE MOBILE MENU ON RESIZE
// =====================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 600) {
        closeMenu();
    }

});

