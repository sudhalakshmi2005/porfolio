// ==============================
// MOBILE NAVIGATION
// ==============================

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

if (menuIcon && navbar) {

    menuIcon.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("active");

        menuIcon.setAttribute("aria-expanded", String(isOpen));

        menuIcon.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

    });


    // Close menu after clicking a navigation link

    navbar.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

            menuIcon.setAttribute("aria-expanded", "false");

            menuIcon.innerHTML = '<i class="fas fa-bars"></i>';

        });

    });

}


// ==============================
// AUTOMATIC FOOTER YEAR
// ==============================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ==============================
// SECTION REVEAL ANIMATION
// ==============================

const sections = document.querySelectorAll("section");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08
        }
    );


    sections.forEach((section) => {

        section.classList.add("reveal");

        revealObserver.observe(section);

    });

}


// ==============================
// ACTIVE NAVIGATION LINK
// ==============================

const pageSections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".navbar a");

if ("IntersectionObserver" in window) {

    const activeObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.getAttribute("id");

                    navLinks.forEach((link) => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${currentId}`
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );


    pageSections.forEach((section) => {

        activeObserver.observe(section);

    });

}