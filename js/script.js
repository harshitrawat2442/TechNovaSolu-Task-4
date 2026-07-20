/*=========================================
        TECHNOVA SOLUTION
=========================================*/

// ============================
// Theme Toggle
// ============================

document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;

    const themeToggle = document.getElementById("themeToggle");

    // Load Saved Theme
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        body.classList.add("dark-mode");

    }

    // Change Icon
    if (themeToggle) {

        themeToggle.innerHTML = body.classList.contains("dark-mode")
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

        themeToggle.addEventListener("click", () => {

            body.classList.toggle("dark-mode");

            if (body.classList.contains("dark-mode")) {

                localStorage.setItem("theme", "dark");

                themeToggle.innerHTML =
                    '<i class="fa-solid fa-sun"></i>';

            } else {

                localStorage.setItem("theme", "light");

                themeToggle.innerHTML =
                    '<i class="fa-solid fa-moon"></i>';

            }

        });

    }

    // ============================
    // Sticky Header
    // ============================

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (!header) return;

        if (window.scrollY > 20) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

    // ============================
    // Back To Top
    // ============================

    const topBtn = document.getElementById("topBtn");

    window.addEventListener("scroll", () => {

        if (!topBtn) return;

        topBtn.style.display =
            window.scrollY > 400 ? "flex" : "none";

    });

    if (topBtn) {

        topBtn.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    // ============================
    // Smooth Scroll
    // ============================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

    // ============================
    // Active Navbar
    // ============================

    const currentPage =
        window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {

        if (link.getAttribute("href") === currentPage) {

            link.classList.add("active");

        }

    });

    // ============================
    // Scroll Animation
    // ============================

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },

        {

            threshold: .15

        }

    );

    document.querySelectorAll(

        ".card,.about-card,.service-card,.contact-card,.team-card,.testimonial-card,.stat-card,.why-card"

    ).forEach(item => {

        item.style.opacity = "0";

        item.style.transform = "translateY(40px)";

        item.style.transition = ".6s";

        observer.observe(item);

    });

    // ============================
    // Footer Year
    // ============================

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    console.log("TechNova Solution Loaded 🚀");

});