// ====================================
// RMS Electric Corporation
// script.js
// ====================================

// Sticky Header
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#041E42";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "#0A2E6D";
        header.style.boxShadow = "none";
    }
});

// Smooth Scroll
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

// =====================
// Counter Animation
// =====================

const counters = document.querySelectorAll(".counter h2");

const animateCounter = () => {

    counters.forEach(counter => {

        const text = counter.innerText.replace("+", "").replace("%", "");

        const target = Number(text);

        if (isNaN(target)) return;

        let count = 0;

        const speed = target / 80;

        const update = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.floor(count);

                if (text.includes("%"))
                    counter.innerText += "%";

                requestAnimationFrame(update);

            } else {

                if (counter.innerText.includes("%"))
                    counter.innerText = target + "%";

                else if (text.includes("500"))
                    counter.innerText = target + "+";

                else
                    counter.innerText = target;

            }

        };

        update();

    });

};

const counterSection = document.querySelector(".counter");

if (counterSection) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter();

                observer.disconnect();

            }

        });

    });

    observer.observe(counterSection);

}

// =====================
// Scroll Animation
// =====================

const cards = document.querySelectorAll(".card");

const reveal = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    card.style.transition = "all 0.7s ease";

    reveal.observe(card);

});

// =====================
// Active Menu
// =====================

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    if (link.href === window.location.href) {

        link.style.color = "#00D4FF";

    }

});

// =====================
// Contact Form
// =====================

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = form.querySelector("input[type='text']").value.trim();

        const email = form.querySelector("input[type='email']").value.trim();

        const mobile = form.querySelector("input[type='tel']").value.trim();

        if (name === "" || email === "" || mobile === "") {

            alert("Please fill all required fields.");

            return;

        }

        alert("Thank you! Your enquiry has been received. We will contact you shortly.");

        form.reset();

    });

}

// =====================
// Back To Top Button
// =====================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "100px";
topBtn.style.right = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#0A2E6D";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "24px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "9999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =====================
// Footer Year
// =====================

document.querySelectorAll("footer p").forEach(p => {

    if (p.innerHTML.includes("©")) {

        p.innerHTML = "© " + new Date().getFullYear() + " RMS Electric Corporation. All Rights Reserved.";

    }

});