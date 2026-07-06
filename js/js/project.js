/* ==========================================
   PROJECTS PAGE JAVASCRIPT
   Student Portfolio
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const searchInput = document.getElementById("search");
    const noResults = document.getElementById("no-results");

    /* ==========================
       FILTER PROJECTS
    ========================== */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            const filter = button.dataset.filter;

            let visibleCards = 0;

            projectCards.forEach(card => {

                const category = card.dataset.category.toLowerCase();

                if (filter === "all" || category.includes(filter)) {

                    card.style.display = "block";

                    setTimeout(() => {

                        card.classList.remove("hide");
                        card.classList.add("show");

                    },100);

                    visibleCards++;

                } else {

                    card.classList.remove("show");
                    card.classList.add("hide");

                    setTimeout(() => {

                        card.style.display = "none";

                    },300);

                }

            });

            noResults.style.display = visibleCards ? "none" : "block";

        });

    });

    /* ==========================
       SEARCH PROJECTS
    ========================== */

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        let visibleCards = 0;

        projectCards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();

            const description = card.querySelector("p").textContent.toLowerCase();

            if (title.includes(value) || description.includes(value)) {

                card.style.display = "block";

                card.classList.add("show");
                card.classList.remove("hide");

                visibleCards++;

            } else {

                card.classList.remove("show");
                card.classList.add("hide");

                setTimeout(() => {

                    card.style.display = "none";

                },300);

            }

        });

        noResults.style.display = visibleCards ? "none" : "block";

    });

    /* ==========================
       CARD HOVER ANIMATION
    ========================== */

    projectCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0px)";

        });

    });

    /* ==========================
       SCROLL REVEAL
    ========================== */

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:0.15

    });

    projectCards.forEach(card => {

        observer.observe(card);

    });

    /* ==========================
       SMOOTH SCROLL
    ========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(e){

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

    /* ==========================
       ACTIVE NAVIGATION
    ========================== */

    const current = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {

        if(link.getAttribute("href") === current){

            link.classList.add("active");

        }

    });

});