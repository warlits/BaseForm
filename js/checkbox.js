const hamburger = document.querySelector('.toggle-burger');
const closeButton = document.querySelector('.close-burger');
const menu = document.querySelector('.menu');
const overlay = document.querySelector('.overlay')

/* open burger */
hamburger.addEventListener("click", () => {
    menu.classList.add("open");
    overlay.classList.add('open')
});

/* close burger */
closeButton.addEventListener("click", () => {
    menu.classList.remove("open");
    overlay.classList.remove('open')
});

overlay.addEventListener("click", () => {
    menu.classList.remove("open");
    overlay.classList.remove("open")
})

