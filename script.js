document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for "Discover Our Vibe" button
    const scrollToSectionBtn = document.querySelector('.scroll-to-section');
    if (scrollToSectionBtn) {
        scrollToSectionBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }

    // --- Animate on Scroll using Intersection Observer ---
    const animateOnScrollElements = document.querySelectorAll('.pillar-card, .button-container'); // Select elements to animate

    const observerOptions = {
        root: null, // viewport as the root
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible'); // Add a class when visible
                observer.unobserve(entry.target); // Stop observing once animated (optional, for one-time animation)
            }
        });
    }, observerOptions);

    animateOnScrollElements.forEach(el => {
        observer.observe(el);
    });

    // --- Custom JavaScript for Advanced Button Effects (if not using GSAP for buttons) ---
    // (Keep your existing button hover JS or simplify it if desired)

    const yappersBtn = document.querySelector('.btn-yappers');
    if (yappersBtn) {
        yappersBtn.addEventListener('animationend', () => {
            yappersBtn.classList.remove('wobble-active');
        });
        // Initial animation for buttons (pop-in) can remain via CSS `animation` property
        // Or you can trigger it here by adding 'is-visible' or similar class
    }

    const degenBtn = document.querySelector('.btn-degen');
    if (degenBtn) {
        degenBtn.addEventListener('mouseout', () => {
            degenBtn.classList.remove('glitch-active');
        });
    }
});
