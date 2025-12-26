"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector(".hamburger-icon");
    hamburger.addEventListener("click", toggleMenu);
    addHamburgerSpans(hamburger);
    const menuLinks = document.querySelector(".menu-links");
    menuLinks.querySelectorAll("li a").forEach((link) => {
        link.addEventListener("click", toggleMenu);
    });
});
const toggleMenu = () => {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
};
const addHamburgerSpans = (hamburger) => {
    for (let i = 0; i < 3; i++) {
        hamburger.appendChild(document.createElement("span"));
    }
};
