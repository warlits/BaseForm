const hamburger = document.querySelector('.toggle-burger');
const closeButton = document.querySelector('.close-burger');
const menu = document.querySelector('.menu');
const overlay = document.querySelector('.overlay');

let scrollPosition = 0;

function openMenu() {
    // Remember where the user currently is
    scrollPosition = window.scrollY;

    menu.classList.add("open");
    overlay.classList.add("open");

    // Lock the page at its current position
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = "100%";
}

function closeMenu() {
    menu.classList.remove("open");
    overlay.classList.remove("open");

    // Unlock the page
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";

    // Return to exactly where the user was
    window.scrollTo(0, scrollPosition);
}

hamburger.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);