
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
