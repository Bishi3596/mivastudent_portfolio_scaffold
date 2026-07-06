/* ==========================================
   MAIN.JS
   Global Portfolio JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       MOBILE MENU
    ========================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");
            menuBtn.classList.toggle("open");

        });

    }

    /* ==========================
       CLOSE MENU WHEN LINK CLICKED
    ========================== */

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            if (navLinks.classList.contains("active")) {

                navLinks.classList.remove("active");
                menuBtn.classList.remove("open");

            }

        });

    });

    /* ==========================
       STICKY NAVBAR
    ========================== */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.classList.add("sticky");

        } else {

            navbar.classList.remove("sticky");

        }

    });

    /* ==========================
       ACTIVE NAVIGATION
    ========================== */

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {

        if (link.getAttribute("href") === currentPage) {

            link.classList.add("active");

        }

    });

    /* ==========================
       TYPING EFFECT
    ========================== */

    const typing = document.getElementById("typing");

    if (typing) {

        const words = [

            "Computer Science Student",

            "Frontend Developer",

            "Problem Solver",

            "Web Designer"

        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function type() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                typing.textContent =
                    currentWord.substring(0, charIndex++);

                if (charIndex > currentWord.length) {

                    deleting = true;

                    setTimeout(type, 1200);

                    return;

                }

            } else {

                typing.textContent =
                    currentWord.substring(0, charIndex--);

                if (charIndex < 0) {

                    deleting = false;

                    wordIndex++;

                    if (wordIndex >= words.length) {

                        wordIndex = 0;

                    }

                }

            }

            setTimeout(type, deleting ? 50 : 100);

        }

        type();

    }

    /* ==========================
       SCROLL REVEAL
    ========================== */

    const reveals = document.querySelectorAll(

        ".card, .project-card, .stat-card, .hero-text, .hero-image, .task"

    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.15

    });

    reveals.forEach(item => observer.observe(item));

    /* ==========================
       COUNTER ANIMATION
    ========================== */

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let count = 0;

        const increment = Math.max(1, Math.ceil(target / 100));

        function updateCounter() {

            count += increment;

            if (count < target) {

                counter.textContent = count;

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = target;

            }

        }

        updateCounter();

    });

    /* ==========================
       SKILL BAR ANIMATION
    ========================== */

    document.querySelectorAll(".progress div").forEach(bar => {

        const width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.width = width;

        }, 500);

    });

    /* ==========================
       BACK TO TOP BUTTON
    ========================== */

    const backButton = document.createElement("button");

    backButton.innerHTML = "↑";

    backButton.className = "back-to-top";

    document.body.appendChild(backButton);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            backButton.classList.add("show");

        } else {

            backButton.classList.remove("show");

        }

    });

    backButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

    /* ==========================
       SMOOTH SCROLL
    ========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

});