document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; 

    const startCount = (el) => {
        const updateCount = () => {
            const target = +el.getAttribute('data-target');
            const count = +el.innerText;

            const inc = target / speed;

            if (count < target) {
                el.innerText = Math.ceil(count + inc);
                // Call the function again shortly
                setTimeout(updateCount, 15);
            } else {
                el.innerText = target.toLocaleString(); 
            }
        };
        updateCount();
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCount(entry.target);
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.5 }); 

    counters.forEach(counter => observer.observe(counter));
});

document.addEventListener("DOMContentLoaded", () => {

    // Smooth scroll to form
    document.querySelectorAll('a[href="#booking-form"]').forEach(btn => {
        btn.addEventListener("click", e => {
            e.preventDefault();
            document.querySelector("#booking-form").scrollIntoView({
                behavior: "smooth"
            });
        });
    });
    const form = document.querySelector("form");
    const button = form?.querySelector("button");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            button.textContent = "Requesting...";
            button.style.opacity = "0.7";

            setTimeout(() => {
                button.textContent = "Request Sent ✓";
                button.style.background = "#2ecc71";

                setTimeout(() => {
                    form.reset();
                    button.textContent = "Request Quote & Check Availability";
                    button.style.background = "";
                    button.style.opacity = "1";
                }, 2000);

            }, 1500);
        });
    }

});

const toggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});