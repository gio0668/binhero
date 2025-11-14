// HERO animation on load
window.addEventListener("load", () => {
    document.querySelector(".hero").classList.add("show");
});

// ----------------------------------------------------
// Smooth Scroll Fade Animations (Intersection Observer)
// ----------------------------------------------------

const fadeItems = document.querySelectorAll(".scroll-fade"); // Targets .poster and .about

const options = {
    // Trigger when 15% of the element is visible
    threshold: 0.15, 
    // Start checking 0px below the viewport
    rootMargin: "0px" 
};

// Create a new observer instance
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // If the element is intersecting (visible)
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            // Stop observing once the animation has been triggered
            observer.unobserve(entry.target); 
        }
    });
}, options);

// Tell the observer to watch all the fade items
fadeItems.forEach(item => {
    observer.observe(item);
});

// ----------------------------------------------------
// Parallax Scroll Effect
// ----------------------------------------------------

const heroBg = document.querySelector('.hero-bg');

window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;

    // Adjusting the vertical position slightly to enhance the parallax feel.
    // The CSS handles the main parallax transformation (translateZ), 
    // this line adds subtle vertical movement as the user scrolls.
    heroBg.style.transform = `translateY(${scrollPosition * 0.3}px)`; 
});