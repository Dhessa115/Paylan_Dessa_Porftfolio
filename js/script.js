

document.addEventListener("DOMContentLoaded", function () {
    console.log("Portfolio JavaScript loaded successfully!");

    /* 
        LIGHT MODE & DARK MODE 
     */
    const THEME_STORAGE_KEY = "dhessa-portfolio-theme";
    const themeToggleBtn = document.querySelector(
        "#themeToggle, #theme-toggle, .theme-toggle, .theme-toggle-btn, [data-theme-toggle]"
    );

    function applyTheme(theme) {
        const isDark = theme === "dark";
        const resolvedTheme = isDark ? "dark" : "light";

        // Apply both class and data-theme attributes so any CSS setup works
        document.documentElement.setAttribute("data-theme", resolvedTheme);
        document.body.setAttribute("data-theme", resolvedTheme);
        document.body.classList.toggle("dark-mode", isDark);

        if (!themeToggleBtn) return;

        // Support FontAwesome <i>
        const fontAwesomeIcon = themeToggleBtn.querySelector("i");
        const spanIcon = themeToggleBtn.querySelector(".theme-icon");
        const moonSvg = themeToggleBtn.querySelector(".icon-moon");
        const sunSvg = themeToggleBtn.querySelector(".icon-sun");

        if (fontAwesomeIcon) {
            fontAwesomeIcon.classList.remove(isDark ? "fa-moon" : "fa-sun");
            fontAwesomeIcon.classList.add(isDark ? "fa-sun" : "fa-moon");
        } else if (spanIcon) {
            spanIcon.textContent = isDark ? "☀" : "☾";
        } else if (moonSvg && sunSvg) {
            moonSvg.style.display = isDark ? "none" : "block";
            sunSvg.style.display = isDark ? "block" : "none";
        } else if (!themeToggleBtn.querySelector("svg")) {
            themeToggleBtn.textContent = isDark ? "☀" : "☾";
        }

        themeToggleBtn.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
        themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    }

    // Load saved theme (defaults to light mode)
    let savedTheme = "light";
    try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "dark" || stored === "light") {
            savedTheme = stored;
        }
    } catch (err) {
        console.warn("Could not read theme from localStorage:", err);
    }

    applyTheme(savedTheme);

    // Toggle theme on button 
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            const isCurrentlyDark =
                document.documentElement.getAttribute("data-theme") === "dark" ||
                document.body.classList.contains("dark-mode");

            const nextTheme = isCurrentlyDark ? "light" : "dark";
            applyTheme(nextTheme);

            try {
                localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
            } catch (err) {
                console.warn("Could not save theme to localStorage:", err);
            }
        });
    }

    /* 
       HOME PAGE - TYPING ANIMATION & CURSOR
      */
    const typingElement = document.querySelector(
        "#typingText, #typing-text, .typing-text"
    );

    if (typingElement) {
        const words = [
            "A Computer Science student",
            "Future Software Engineer"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let isDeleting = false;

        const typingSpeed = 75;
        const deletingSpeed = 40;
        const pauseAfterTyping = 1600;
        const pauseAfterDeleting = 400;

        typingElement.textContent = "";
        typingElement.setAttribute("aria-live", "polite");
        typingElement.classList.add("typing-cursor");

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            typingElement.textContent = words[0];
        } else {
            function typeAnimation() {
                const currentWord = words[wordIndex];

                if (!isDeleting) {
                    typingElement.textContent = currentWord.substring(
                        0,
                        characterIndex + 1
                    );
                    characterIndex++;

                    if (characterIndex === currentWord.length) {
                        isDeleting = true;
                        setTimeout(typeAnimation, pauseAfterTyping);
                        return;
                    }
                    setTimeout(typeAnimation, typingSpeed);
                } else {
                    typingElement.textContent = currentWord.substring(
                        0,
                        characterIndex - 1
                    );
                    characterIndex--;

                    if (characterIndex === 0) {
                        isDeleting = false;
                        wordIndex = (wordIndex + 1) % words.length;
                        setTimeout(typeAnimation, pauseAfterDeleting);
                        return;
                    }
                    setTimeout(typeAnimation, deletingSpeed);
                }
            }

            setTimeout(typeAnimation, 700);
        }
    }

    /* 
       NAVIGATION ACTIVE PAGE HIGHLIGHT & SMOOTH SCROLL
       */
    const navLinks = document.querySelectorAll(".nav-links a, .nav-link");
    const currentPage =
        window.location.pathname.split("/").pop().toLowerCase() || "index.html";

    navLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");
        if (!linkPage) return;

        if (linkPage.startsWith("#")) {
            link.addEventListener("click", function () {
                navLinks.forEach((item) => item.classList.remove("active"));
                link.classList.add("active");
            });
            return;
        }

        const linkFile = linkPage.split("/").pop().split("?")[0].toLowerCase();
        link.classList.remove("active");

        if (linkFile === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetID = link.getAttribute("href");
            if (!targetID || targetID === "#") return;

            const targetElement = document.querySelector(targetID);
            if (targetElement) {
                event.preventDefault();
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    /* 
        SCROLL REVEAL & PAGE ELEMENT ANIMATIONS
   */
    const revealElements = document.querySelectorAll(".reveal, [data-reveal]");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("visible"));
    }

    document.querySelectorAll(".skill-item").forEach(function (item) {
        item.addEventListener("mouseenter", () => item.classList.add("skill-hover"));
        item.addEventListener("mouseleave", () => item.classList.remove("skill-hover"));
    });

    document.querySelectorAll(".resume-section").forEach(function (section) {
        section.classList.add("resume-loaded");
    });

    document
        .querySelectorAll(".about-main img, .about-image, .about-banner")
        .forEach(function (image) {
            if (image.complete) {
                image.classList.add("image-loaded");
            } else {
                image.addEventListener("load", () =>
                    image.classList.add("image-loaded")
                );
            }
        });

    document
        .querySelectorAll("#currentYear, .current-year")
        .forEach(function (element) {
            element.textContent = new Date().getFullYear();
        });

    /* 
        PORTFOLIO PAGE CATEGORY CARDS
       */
    const categoryCards = document.querySelectorAll(".category-link");

    categoryCards.forEach(function (card) {
        const link = card.getAttribute("href");
        if (!link || link === "#") {
            card.setAttribute("aria-disabled", "true");
        }

        card.addEventListener("click", function (event) {
            if (event.target.closest("a, button")) return;
            const destination = card.getAttribute("href");
            if (destination && destination !== "#") {
                window.location.href = destination;
            }
        });

        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                const destination = card.getAttribute("href");
                if (destination && destination !== "#") {
                    window.location.href = destination;
                }
            }
        });

        card.addEventListener("mouseenter", () => card.classList.add("card-hover"));
        card.addEventListener("mouseleave", () => card.classList.remove("card-hover"));
    });

    const portfolioPage = document.querySelector(".portfolio-page");
    if (portfolioPage) {
        portfolioPage.classList.add("portfolio-loaded");
    }

    /*
      SPECIAL PAGE PREVIEW & LIGHTBOX
    */
    const DEFAULT_GITHUB_URL =
        "https://dhessa115.github.io/Dhessa-Portfolio-V1/about.html";

    document
        .querySelectorAll(
            ".click-view-btn, .click-view, .view-btn, .github-link, [data-github], .view-special, .website-preview"
        )
        .forEach(function (button) {
            button.addEventListener("click", function (event) {
                const rawLink =
                    button.getAttribute("data-github") ||
                    button.getAttribute("data-preview") ||
                    button.getAttribute("data-url") ||
                    button.getAttribute("href");

                const cleanLink = rawLink ? rawLink.trim() : "";

            
                if (
                    cleanLink &&
                    !cleanLink.startsWith("#") &&
                    !/^https?:\/\//i.test(cleanLink) &&
                    !cleanLink.includes("](")
                ) {
                    event.preventDefault();
                    window.location.href = new URL(
                        cleanLink,
                        window.location.href
                    ).href;
                    return;
                }

            
                const isValidHttpUrl = /^https?:\/\/[^\s\]]+$/i.test(cleanLink);
                const targetUrl = isValidHttpUrl ? cleanLink : DEFAULT_GITHUB_URL;

                event.preventDefault();
                window.open(targetUrl, "_blank", "noopener,noreferrer");
            });
        });

    const projectImages = document.querySelectorAll(
        ".special-image, .special-gallery img"
    );

    if (projectImages.length > 0) {
        let currentImageIndex = 0;
        const imageSources = Array.from(projectImages).map((img) => img.src);
        let lightbox = document.querySelector("#specialLightbox");

        if (!lightbox) {
            lightbox = document.createElement("div");
            lightbox.id = "specialLightbox";
            lightbox.className = "special-lightbox";
            lightbox.innerHTML = `
                <button class="lightbox-close" type="button" aria-label="Close image preview">&times;</button>
                <button class="lightbox-prev" type="button" aria-label="Previous image">&#10094;</button>
                <img class="lightbox-image" src="" alt="Project preview">
                <button class="lightbox-next" type="button" aria-label="Next image">&#10095;</button>
            `;
            document.body.appendChild(lightbox);
        }

        function showImage(index) {
            currentImageIndex = (index + imageSources.length) % imageSources.length;
            const lightboxImage = lightbox.querySelector(".lightbox-image");
            lightboxImage.src = imageSources[currentImageIndex];
            lightboxImage.alt =
                projectImages[currentImageIndex].alt || "Project image preview";
            lightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        }

        function closeLightbox() {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        }

        projectImages.forEach(function (image, index) {
            image.style.cursor = "zoom-in";
            image.addEventListener("click", () => showImage(index));
        });

        lightbox
            .querySelector(".lightbox-close")
            .addEventListener("click", closeLightbox);
        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) closeLightbox();
        });
        lightbox
            .querySelector(".lightbox-next")
            .addEventListener("click", () => showImage(currentImageIndex + 1));
        lightbox
            .querySelector(".lightbox-prev")
            .addEventListener("click", () => showImage(currentImageIndex - 1));

        document.addEventListener("keydown", function (event) {
            if (!lightbox.classList.contains("active")) return;
            if (event.key === "Escape") closeLightbox();
            if (event.key === "ArrowRight") showImage(currentImageIndex + 1);
            if (event.key === "ArrowLeft") showImage(currentImageIndex - 1);
        });
    }

    document.querySelectorAll(".special-external-link").forEach(function (link) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
    });
    
    /* 
        CONTACT PAGE FORM 
     */
    const contactForm = document.querySelector(
        "#contactForm, #contact-form, .contact-form"
    );

    if (contactForm) {
        const nameInput = contactForm.querySelector(
            '[name="name"], [name="fullName"], #user-name, #name'
        );
        const emailInput = contactForm.querySelector(
            '[name="email"], #user-email, #email'
        );
        const messageInput = contactForm.querySelector(
            '[name="message"], #user-message, #message'
        );
        const sendMessageBtn = contactForm.querySelector(
            '#sendMessageBtn, #send-btn, .send-btn, button[type="submit"], input[type="submit"]'
        );

        const originalButtonText = sendMessageBtn
            ? sendMessageBtn.textContent.trim() || "Send Message"
            : "Send Message";

        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nameVal = nameInput ? nameInput.value.trim() : "";
            const emailVal = emailInput ? emailInput.value.trim() : "";
            const messageVal = messageInput ? messageInput.value.trim() : "";

            if (!nameVal || !emailVal || !messageVal) {
                return;
            }

            if (sendMessageBtn) {
                sendMessageBtn.classList.add("is-sent");
                sendMessageBtn.textContent = "Sent Message";
                sendMessageBtn.disabled = true;

                setTimeout(function () {
                    contactForm.reset();
                    sendMessageBtn.classList.remove("is-sent");
                    sendMessageBtn.textContent = originalButtonText;
                    sendMessageBtn.disabled = false;
                }, 3000);
            }
        });
    }
});