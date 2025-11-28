// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
});

// Fade-in sections & skill bar animation
const fadeElements = document.querySelectorAll(".fade-in");
const skillsSection = document.getElementById("skills");
const skillFills = document.querySelectorAll(".skill-fill");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");

                // Animate skill bars when skills section appears
                if (entry.target.id === "skills") {
                    skillsSection.classList.add("skills-animated");
                    skillFills.forEach((fill) => {
                        const level = fill.getAttribute("data-level");
                        fill.style.setProperty("--target-width", level + "%");
                        fill.style.width = level + "%";
                    });
                }
            }
        });
    },
    { threshold: 0.25 }
);

fadeElements.forEach((el) => observer.observe(el));

// Resume "Show More / Hide" toggle
const toggleResumeBtn = document.getElementById("toggleResumeBtn");
const resumeDetails = document.getElementById("resumeDetails");

toggleResumeBtn.addEventListener("click", () => {
    const isShown = resumeDetails.classList.toggle("show");
    toggleResumeBtn.textContent = isShown ? "Hide Details" : "Show More Details";
});

// Simple contact form handler (demo only)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "Thank you! Your message has been recorded (demo only).";
    formStatus.style.color = "#16a34a";
    contactForm.reset();
});

// Scroll-to-top button
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});