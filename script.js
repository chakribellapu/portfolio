// Mobile Menu Toggle

const menuIcon = document.getElementById("menuIcon");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll("header nav a");

if (menuIcon) {
    menuIcon.addEventListener("click", () => {
        menuIcon.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
}

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menuIcon.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// Navbar Active Link Highlight

const sections = document.querySelectorAll("section");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {

            navLinks.forEach(links => {
                links.classList.remove("active");
            });

            document.querySelector("header nav a[href*=" + id + "]")
            .classList.add("active");
        }
    });
};


// Smooth Reveal Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

const hiddenElements = document.querySelectorAll(
    ".home-content, .home-img, .about-content, .skill-box, .project-card, .contact-content"
);

hiddenElements.forEach((el) => observer.observe(el));


// Typing Effect

const text = [
    "Cloud Engineer",
    "DevOps Enthusiast",
    "AWS Learner",
    "Frontend Developer"
];

let speed = 100;
let textIndex = 0;
let charIndex = 0;

const typingText = document.createElement("span");
typingText.style.color = "#00abf0";

const h3Element = document.querySelector(".home-content h3");
if (h3Element) {
    h3Element.appendChild(typingText);
}

function typeEffect() {

    if (charIndex < text[textIndex].length) {

        typingText.textContent += text[textIndex].charAt(charIndex);
        charIndex++;

        setTimeout(typeEffect, speed);

    } else {

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    if (charIndex > 0) {

        typingText.textContent = text[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    } else {

        textIndex++;

        if (textIndex >= text.length) {
            textIndex = 0;
        }

        setTimeout(typeEffect, 500);
    }
}

typeEffect();


// Scroll To Top Button

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.padding = "12px 18px";
scrollBtn.style.fontSize = "20px";
scrollBtn.style.border = "2px solid #0066cc";
scrollBtn.style.borderRadius = "0px";
scrollBtn.style.background = "linear-gradient(135deg, #0066cc, #003d7a)";
scrollBtn.style.color = "#00d9ff";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "999";
scrollBtn.style.transition = "all 0.3s ease";
scrollBtn.style.boxShadow = "0 0 15px rgba(0, 102, 204, 0.5)";
scrollBtn.style.fontFamily = "JetBrains Mono, monospace";
scrollBtn.style.fontWeight = "bold";

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        scrollBtn.style.display = "flex";
        scrollBtn.style.justifyContent = "center";
        scrollBtn.style.alignItems = "center";
    } else {
        scrollBtn.style.display = "none";
    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

scrollBtn.addEventListener("mouseenter", () => {
    scrollBtn.style.transform = "translateY(-5px)";
    scrollBtn.style.boxShadow = "0 10px 30px rgba(0, 217, 255, 0.8), 0 0 20px rgba(0, 102, 204, 0.6)";
    scrollBtn.style.textShadow = "0 0 10px rgba(0, 217, 255, 0.8)";
    scrollBtn.style.color = "#00ffff";
});

scrollBtn.addEventListener("mouseleave", () => {
    scrollBtn.style.transform = "translateY(0)";
    scrollBtn.style.boxShadow = "0 0 15px rgba(0, 102, 204, 0.5)";
    scrollBtn.style.textShadow = "none";
    scrollBtn.style.color = "#00d9ff";
});
