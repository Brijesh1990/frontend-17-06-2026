
// Select HTML Elements
let slides = document.getElementById("slides");
let dotsContainer = document.getElementById("dots");

// Get Total Slides
let totalSlides = document.querySelectorAll(".slide").length;

// Current Slide Index
let currentIndex = 0;

// Create Navigation Dots
for (let i = 0; i < totalSlides; i++) {

let dot = document.createElement("span");

dot.classList.add("dot");

dot.onclick = function () {
goToSlide(i);
resetTimer();
};

dotsContainer.appendChild(dot);
}

let dots = document.querySelectorAll(".dot");

// Display Slide
function showSlide() {

slides.style.transform =
`translateX(-${currentIndex * 100}%)`;

// Update Active Dot
dots.forEach((dot, index) => {
dot.classList.toggle(
"active",
index === currentIndex
);
});

}

// Next Slide
function nextSlide() {

currentIndex++;

if (currentIndex >= totalSlides) {
currentIndex = 0;
}

showSlide();
resetTimer();
}

// Previous Slide
function prevSlide() {

currentIndex--;

if (currentIndex < 0) {
currentIndex = totalSlides - 1;
}

showSlide();
resetTimer();
}

// Go To Specific Slide
function goToSlide(index) {

currentIndex = index;
showSlide();

}

// Automatic Slider Every 2 Seconds
let slideTimer = setInterval(function () {

currentIndex++;

if (currentIndex >= totalSlides) {
currentIndex = 0;
}

showSlide();

}, 3000);

// Reset Timer After Button Click
function resetTimer() {

clearInterval(slideTimer);

slideTimer = setInterval(function () {

currentIndex++;

if (currentIndex >= totalSlides) {
currentIndex = 0;
}

showSlide();

}, 2000);

}

// Initialize Slider
showSlide();
