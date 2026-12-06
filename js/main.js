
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

    if (menuToggle && nav) {
        menuToggle.setAttribute("type", "button");

        const closeMobileMenu = () => {
            nav.classList.remove("active");
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            menuToggle.setAttribute("aria-expanded", "false");
        };

        menuToggle.addEventListener("click", event => {
            event.stopPropagation();
            const isOpen = nav.classList.toggle("active");

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        document.addEventListener("click", event => {
            if (nav.classList.contains("active")
                && !nav.contains(event.target)
                && !menuToggle.contains(event.target)) {
                closeMobileMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && nav.classList.contains("active")) {
                closeMobileMenu();
                menuToggle.focus();
            }
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });
    }

    // JOURNEY VIDEO MODAL
    const journeyVideoTriggers = document.querySelectorAll(".journey-video-trigger");
    const journeyVideoDialog = document.getElementById("journeyVideoDialog");
    const journeyVideo = journeyVideoDialog.querySelector("video");
    const journeyVideoClose = journeyVideoDialog.querySelector(".journey-video-close");
    let activeJourneyTrigger = null;

    journeyVideoTriggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            activeJourneyTrigger = trigger;
            journeyVideoDialog.showModal();
            journeyVideo.play().catch(error => {
                if (error.name !== "NotAllowedError") {
                    console.error("Could not play the journey video.", error);
                }
            });
        });
    });

    journeyVideoClose.addEventListener("click", () => {
        journeyVideoDialog.close();
    });

    journeyVideoDialog.addEventListener("click", event => {
        if (event.target === journeyVideoDialog) {
            journeyVideoDialog.close();
        }
    });

    journeyVideoDialog.addEventListener("close", () => {
        journeyVideo.pause();
        journeyVideo.currentTime = 0;
        if (activeJourneyTrigger) {
            activeJourneyTrigger.focus();
        }
    });

    // REGISTRATION FORM
    const registrationForm = document.getElementById("registration-form");
    const formNotice = document.getElementById("form-notice");

    if (registrationForm) {
        registrationForm.addEventListener("submit", event => {
            event.preventDefault();
            formNotice.textContent = "Cảm ơn bạn đã để lại thông tin. Vui lòng liên hệ Zalo Coach Yến: 0935 626 186.";
            registrationForm.reset();
        });
    }

});
