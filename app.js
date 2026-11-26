//DOM Elements 
const menuBtn = document.getElementById("menu-btn");
const closeMenuBtn = document.getElementById("close-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

//Event Listeners
menuBtn.addEventListener("click", openMenu);
closeMenuBtn.addEventListener("click", closeMenu);

//Functions
function openMenu() {
    mobileMenu.classList.add("is-open");
}

function closeMenu() {
    mobileMenu.classList.remove("is-open");
}
