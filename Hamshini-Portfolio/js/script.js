
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}


/* =========================================
   2. PHOTOGRAPHY LIGHTBOX
========================================= */

const galleryButtons = document.querySelectorAll(".gallery-item button");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

if (lightbox && lightboxImage && lightboxClose) {

    galleryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const image = button.querySelector("img");

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.classList.add("show");
            lightbox.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

            lightboxClose.focus();

        });

    });


    function closeLightbox() {

        lightbox.classList.remove("show");
        lightbox.setAttribute("aria-hidden", "true");

        lightboxImage.src = "";

        document.body.style.overflow = "";

    }


    lightboxClose.addEventListener("click", closeLightbox);


    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            lightbox.classList.contains("show")
        ) {
            closeLightbox();
        }

    });

}


/* =========================================
   3. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const recipient = "YOUR_EMAIL@example.com";

        const subject = encodeURIComponent(
            "Portfolio Enquiry from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:" + recipient +
            "?subject=" + subject +
            "&body=" + body;

    });

}
