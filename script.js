// Smooth scroll to the letter
function scrollToLetter() {
    const letter = document.getElementById("letter");

    if (letter) {
        letter.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// Fade-in animation for sections
window.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll("section");

    sections.forEach((section) => {
        section.style.opacity = "0";
        section.style.transform = "translateY(40px)";
        section.style.transition = "all 1s ease";
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }

        });

    }, {
        threshold: 0.2
    });

    sections.forEach(section => observer.observe(section));

});

// Floating hearts
setInterval(() => {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.opacity = "0.8";
    heart.style.pointerEvents = "none";
    heart.style.transition = "transform 6s linear, opacity 6s linear";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform = "translateY(-110vh)";
        heart.style.opacity = "0";
    });

    setTimeout(() => {
        heart.remove();
    }, 6000);

}, 900);

// Change page title when she leaves the tab
document.addEventListener("visibilitychange", () => {

    if (document.hidden) {
        document.title = "Come back ❤️";
    } else {
        document.title = "For Dieana ❤️";
    }

});
