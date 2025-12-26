document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector(
        ".hamburger-icon"
    )! as HTMLDivElement;
    hamburger.addEventListener("click", toggleMenu);
    addHamburgerSpans(hamburger);

    const menuLinks = document.querySelector(
        ".menu-links"
    )! as HTMLDListElement;
    

    menuLinks.querySelectorAll("li a").forEach((link) => {
        link.addEventListener("click", toggleMenu);
    })
});

const toggleMenu = () => {
    const menu = document.querySelector(".menu-links")!;
    const icon = document.querySelector(".hamburger-icon")!;
    menu.classList.toggle("open");
    icon.classList.toggle("open");
};

const addHamburgerSpans = (hamburger: HTMLDivElement) => {
    for (let i = 0; i < 3; i++) {
        hamburger.appendChild(document.createElement("span"));
    }
};
