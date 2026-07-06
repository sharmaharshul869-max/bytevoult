
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(13,17,23,.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    } else {

        header.style.background = "rgba(20,20,30,.65)";
        header.style.boxShadow = "none";

    }

});

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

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
   Fade Up Animation
========================== */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(".card, .feature-card, .stat-card").forEach(item => {

    observer.observe(item);

});

/* ==========================
   Floating Hero Cards
========================== */

document.querySelectorAll(".card").forEach((card, index) => {

    card.style.animationDelay = `${index * 0.3}s`;

    card.classList.add("floating");

});

/* ==========================
   Upload Button Demo
========================== */

const uploadBtn = document.querySelector(".btn");

if (uploadBtn) {

    uploadBtn.addEventListener("click", () => {

        alert("📂 File Upload Feature Backend se connect hoga.");

    });

}

/* ==========================
   Learn More Button
========================== */

const learnBtn = document.querySelector(".btn-outline");

if (learnBtn) {

    learnBtn.addEventListener("click", () => {

        document.querySelector(".features")?.scrollIntoView({

            behavior: "smooth"

        });

    });

}

console.log("✅ Main.js Loaded Successfully");