/* ==========================================
   ABOUT PAGE JAVASCRIPT
   Alimot Yussuf Portfolio
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       MOBILE NAVIGATION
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
       ACTIVE NAVIGATION LINK
    ========================== */

    const currentPage = window.location.pathname.split("/").pop();

    const links = document.querySelectorAll(".nav-links a");

    links.forEach(link => {

        if (link.getAttribute("href") === currentPage) {

            link.classList.add("active");

        }

    });

    /* ==========================
       SCROLL REVEAL
    ========================== */

    const reveals = document.querySelectorAll(

        ".card, .project-card, .skill, table, .hero-text, .hero-image"

    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.2

    });

    reveals.forEach(item => observer.observe(item));

    /* ==========================
       SKILL BAR ANIMATION
    ========================== */

    const progressBars = document.querySelectorAll(".progress div");

    progressBars.forEach(bar => {

        const width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.width = width;

        }, 500);

    });

    /* ==========================
       COUNTER ANIMATION
    ========================== */

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        let count = 0;

        const speed = target / 100;

        function updateCounter() {

            count += speed;

            if (count < target) {

                counter.innerText = Math.floor(count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target;

            }

        }

        updateCounter();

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

    /* ==========================
       BACK TO TOP BUTTON
    ========================== */

    const backBtn = document.createElement("button");

    backBtn.innerHTML = "↑";

    backBtn.className = "back-to-top";

    document.body.appendChild(backBtn);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backBtn.classList.add("show");

        } else {

            backBtn.classList.remove("show");

        }

    });

    backBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

    /* ==========================
       FOOTER COPYRIGHT
    ========================== */

    const year = new Date().getFullYear();

    const footer = document.querySelector("footer p");

    if (footer) {

        footer.innerHTML = `© ${year} Alimot Yussuf | All Rights Reserved`;

    }

});