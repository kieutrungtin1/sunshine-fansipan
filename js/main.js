
/* =================================
   SUNSHINE CENTER - MAIN JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Fansipan Sunshine Website initialized!");
});


document.addEventListener("DOMContentLoaded", () => {

    // HEADER SCROLL EFFECT
    const header = document.getElementById("header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });


    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    menuToggle.addEventListener("click", () => {

        nav.classList.toggle("active");

        const isOpen = nav.classList.contains("active");

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // CLOSE MENU AFTER CLICKING LINK
    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {
            nav.classList.remove("active");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");
        });

    });

});

/* =========================
   ACTIVITIES FILTER
========================= */

const activityCards = document.querySelectorAll(".activity-card");

const yearButtons = document.querySelectorAll(".activity-filter");

const typeButtons = document.querySelectorAll(
    ".activity-type-filter"
);

let selectedYear = "all";
let selectedType = "all";

function filterActivities() {

    activityCards.forEach(card => {

        const cardYear = card.dataset.year;
        const cardType = card.dataset.type;

        const matchYear =
            selectedYear === "all" ||
            cardYear === selectedYear;

        const matchType =
            selectedType === "all" ||
            cardType === selectedType;

        if (matchYear && matchType) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }

    });

}

// Filter by year
yearButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedYear = this.dataset.year;

        yearButtons.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        filterActivities();

    });

});

// Filter by content type
typeButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedType = this.dataset.type;

        typeButtons.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        filterActivities();

    });

});
