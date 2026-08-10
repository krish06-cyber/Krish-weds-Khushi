/* =========================================
   PAGE LOADER
========================================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 1000);

});


/* =========================================
   NAVIGATION
========================================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".navbar nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("show");

});


/* Close mobile menu after clicking link */

document.querySelectorAll(".navbar nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("show");

    });

});


/* =========================================
   SCROLL TO SECTION
========================================= */

function scrollToSection(id) {

    const section = document.getElementById(id);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    },

    {
        threshold: 0.15
    }

);


/* Observe normal animated elements */

document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
).forEach(element => {

    observer.observe(element);

});


/* =========================================
   FUNCTION CARD POPUP ANIMATION
========================================= */

const functionCards =
    document.querySelectorAll(".popup-card");


const cardObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry, index) => {

            if (entry.isIntersecting) {

                setTimeout(() => {

                    entry.target.classList.add("active");

                }, index * 150);

            }

        });

    },

    {
        threshold: 0.15
    }

);


functionCards.forEach(card => {

    cardObserver.observe(card);

});


/* =========================================
   GALLERY LIGHTBOX
========================================= */

const galleryItems =
    document.querySelectorAll(".gallery-item");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxClose =
    document.getElementById("lightboxClose");


galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const image =
            item.querySelector("img");

        lightboxImage.src =
            image.src;

        lightboxImage.alt =
            image.alt;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* Close popup */

lightboxClose.addEventListener("click", closeLightbox);


/* Close when clicking outside image */

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* Escape key */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


/* =========================================
   PARALLAX HERO EFFECT
========================================= */

window.addEventListener("scroll", () => {

    const hero =
        document.querySelector(".hero");

    const scrollPosition =
        window.scrollY;

    if (scrollPosition < window.innerHeight) {

        hero.style.backgroundPosition =
            `center ${scrollPosition * 0.25}px`;

    }

});


/* =========================================
   TEXT HOVER EFFECT
========================================= */

const headings =
    document.querySelectorAll(
        ".section-heading h2, .story-content h3"
    );


headings.forEach(heading => {

    heading.addEventListener("mouseenter", () => {

        heading.style.transition =
            "0.4s ease";

        heading.style.transform =
            "translateY(-5px)";

    });

    heading.addEventListener("mouseleave", () => {

        heading.style.transform =
            "translateY(0)";

    });

});


/* =========================================
   RANDOM DELAY FOR REVEAL ELEMENTS
========================================= */

document
    .querySelectorAll(".reveal")
    .forEach((element, index) => {

        element.style.transitionDelay =
            `${(index % 4) * 0.12}s`;

    });