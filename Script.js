
const navLinks = document.querySelectorAll(".nav-link");
const indicator = document.querySelector(".indicator");

// Position the indicator initially
function moveIndicator(el) {
    indicator.style.width = el.offsetWidth + "px";
    indicator.style.transform = `translateX(${el.offsetLeft}px)`;
}
// On page load, position it under the active link
const activeLink = document.querySelector(".nav-link.active");
if (activeLink) moveIndicator(activeLink);

for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
        // Remove 'active' class from all
        for (let j = 0; j < navLinks.length; j++) {
            navLinks[j].classList.remove("active");
        }
        // Add 'active' to clicked one
        this.classList.add("active");
        // Move indicator
        moveIndicator(this);
    });
}

