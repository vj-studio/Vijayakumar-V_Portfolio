// =============================
// Typing Effect
// =============================

document.addEventListener("DOMContentLoaded", function () {

    const text = "VijayaKumar V";
    const typing = document.getElementById("typing");

    let i = 0;

    function typeEffect() {

        if (i < text.length) {

            typing.innerHTML += text.charAt(i);
            i++;

            setTimeout(typeEffect, 120);
        }
    }

    typeEffect();

    // =============================
    // Scroll Reveal Animation
    // =============================

    const reveals = document.querySelectorAll(".reveal");

    function revealOnScroll() {

        reveals.forEach((element) => {

            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = 120;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

});