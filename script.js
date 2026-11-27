
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Close menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// Dark and Light Mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeToggle.textContent = "☾";
    } else {
        themeToggle.textContent = "☀";
    }
});

// Typing Animation
const typing = document.getElementById("typing");

const words = [
    "Web Developer",
    "College Student",
    "Programmer",
    "AI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (reducedMotion) {
    typing.textContent = words[0];
} else {
    function typeEffect() {
        const currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typing.textContent = currentWord.substring(0, charIndex);

        let speed = deleting ? 50 : 100;

        if (!deleting && charIndex === currentWord.length) {
            deleting = true;
            speed = 1200;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    "section:not(.hero), .education-card, .project-card, .cert-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("show");
    });
}

// Animated Skill Progress Bars
const skillBars = document.querySelectorAll(".progress div");

if ("IntersectionObserver" in window && !reducedMotion) {
    const skillObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate");
                skillObserver.unobserve(entry.target);
            }
        });
    });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
} else {
    skillBars.forEach(bar => {
        bar.classList.add("animate");
    });
}

// Contact Form Validation
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
        formMessage.style.color = "#fb7185";
        formMessage.textContent =
            "Please enter a valid name.";
        return;
    }

    if (!emailPattern.test(email)) {
        formMessage.style.color = "#fb7185";
        formMessage.textContent =
            "Please enter a valid email address.";
        return;
    }

    if (message.length < 10) {
        formMessage.style.color = "#fb7185";
        formMessage.textContent =
            "Message must contain at least 10 characters.";
        return;
    }

    formMessage.style.color = "#4ade80";
    formMessage.textContent =
        "Form validated successfully! Demo only - no email sent.";

    contactForm.reset();
});

// Back to Top
document.querySelector(".back-top").addEventListener(
    "click",
    function() {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    }
);
