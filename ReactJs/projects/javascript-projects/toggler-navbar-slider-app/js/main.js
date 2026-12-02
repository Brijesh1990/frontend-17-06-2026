
/* ==============================
   MOBILE SIDEBAR
================================ */

const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function showMenu() {
    sidebar.classList.add("active");
    overlay.classList.add("active");

    sidebar.setAttribute("aria-hidden", "false");
    openMenu.setAttribute("aria-expanded", "true");

    document.body.style.overflow = "hidden";
}

function hideMenu() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");

    sidebar.setAttribute("aria-hidden", "true");
    openMenu.setAttribute("aria-expanded", "false");

    document.body.style.overflow = "";
}

openMenu.addEventListener("click", showMenu);
closeMenu.addEventListener("click", hideMenu);
overlay.addEventListener("click", hideMenu);

document.querySelectorAll(".sidebar-links a").forEach(link => {
    link.addEventListener("click", hideMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideMenu();
    }
});


/* ==============================
   IMAGE SLIDER
================================ */

const slides = document.getElementById("slides");
const dotsContainer = document.getElementById("dots");

const totalSlides = slides.children.length;

let currentSlide = 0;
let sliderInterval;

function createDots() {

    dotsContainer.innerHTML = "";

    for (let i = 0; i < totalSlides; i++) {

        const dot = document.createElement("span");

        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.setAttribute("role", "button");
        dot.setAttribute("tabindex", "0");

        dot.addEventListener("click", () => {
            goToSlide(i);
        });

        dot.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                goToSlide(i);
            }
        });

        dotsContainer.appendChild(dot);
    }
}

function updateSlider() {

    slides.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    const dots = dotsContainer.querySelectorAll("span");

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            "active",
            index === currentSlide
        );
    });
}

function goToSlide(index) {

    currentSlide = (index + totalSlides) % totalSlides;

    updateSlider();
    restartSlider();
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

function restartSlider() {

    clearInterval(sliderInterval);

    sliderInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }, 5000);
}

createDots();
updateSlider();
restartSlider();


/* ==============================
   PAUSE SLIDER ON HOVER
================================ */

const sliderContainer =
    document.querySelector(".slider-container");

sliderContainer.addEventListener("mouseenter", () => {
    clearInterval(sliderInterval);
});

sliderContainer.addEventListener("mouseleave", () => {
    restartSlider();
});


/* ==============================
   CONTACT FORM
================================ */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    formMessage.textContent =
        "Thank you! Your message is ready to be submitted.";

    formMessage.style.color = "#16a34a";

    contactForm.reset();

});


/* ==============================
   NEWSLETTER FORM
================================ */

const newsletterForm =
    document.getElementById("newsletterForm");

const newsletterMessage =
    document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!newsletterForm.checkValidity()) {
        newsletterForm.reportValidity();
        return;
    }

    newsletterMessage.textContent =
        "Thank you for subscribing!";

    newsletterMessage.style.color = "#06b6d4";

    newsletterForm.reset();

});


/* ==============================
   AOS ANIMATIONS
================================ */

AOS.init({

    duration: 1000,

    offset: 100,

    easing: "ease-in-out",

    once: true,

    mirror: false,

    disable: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches

});



// =========================
// 3 SECOND PAGE LOADER
// =========================

const preloader = document.getElementById("preloader");

if (preloader) {

    document.body.style.overflow = "hidden";

    setTimeout(function () {

        preloader.classList.add("hide-loader");

        document.body.style.overflow = "";

        setTimeout(function () {
            preloader.remove();
        }, 600);

    }, 3000);

}
