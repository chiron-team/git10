/**
 * Main JavaScript file
 * Handles interactive functionality for the website
 */

(function() {
    'use strict';

    // DOM Elements
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const contactForm = document.querySelector('.contact-form');

    /**
     * Mobile Menu Toggle
     */
    function initMobileMenu() {
        if (!mobileMenuToggle || !navMenu) return;

        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.nav-container')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /**
     * Smooth Scroll for anchor links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Skip if it's just '#'
                if (href === '#') {
                    e.preventDefault();
                    return;
                }

                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Form Validation and Submission
     */
    function initContactForm() {
        if (!contactForm) return;

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Basic validation
            if (!data.name || !data.email || !data.message) {
                alert('Please fill in all fields');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                alert('Please enter a valid email address');
                return;
            }

            // In a real application, you would send this data to a server
            console.log('Form submitted:', data);
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            
            // Reset form
            this.reset();
        });

        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }

    /**
     * Validate individual form field
     */
    function validateField(field) {
        const value = field.value.trim();
        
        if (field.hasAttribute('required') && !value) {
            field.style.borderColor = 'var(--color-error)';
            return false;
        }

        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                field.style.borderColor = 'var(--color-error)';
                return false;
            }
        }

        field.style.borderColor = 'var(--color-border)';
        return true;
    }

    /**
     * Active Navigation Link on Scroll
     */
    function initActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        
        function updateActiveLink() {
            const scrollPosition = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        window.addEventListener('scroll', updateActiveLink);
        updateActiveLink(); // Call once on load
    }

    /**
     * Lazy Loading Images
     */
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                            observer.unobserve(img);
                        }
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    /**
     * Add animation on scroll
     */
    function initScrollAnimations() {
        if ('IntersectionObserver' in window) {
            const animateObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            }, {
                threshold: 0.1
            });

            document.querySelectorAll('.feature-card, .section-title').forEach(el => {
                animateObserver.observe(el);
            });
        }
    }

    /**
     * Counter
     * Manages state, DOM updates, and accessibility announcements for the
     * Apple-styled counter widget.
     */
    function initCounter() {
        const valueEl = document.getElementById('counter-value');
        const decrementBtn = document.getElementById('counter-decrement');
        const resetBtn = document.getElementById('counter-reset');
        const incrementBtn = document.getElementById('counter-increment');

        // Bail out gracefully when the counter section is not present
        if (!valueEl || !decrementBtn || !resetBtn || !incrementBtn) return;

        let count = 0;
        const BUMP_CLASS = 'counter-value-bump';
        const BUMP_DURATION = 150; // ms — must align with CSS transition-fast

        /** Apply the correct colour class based on the current count. */
        function applyColorClass() {
            valueEl.classList.toggle('is-positive', count > 0);
            valueEl.classList.toggle('is-negative', count < 0);
        }

        /**
         * Render the current count and briefly scale the number up so the
         * user gets clear visual confirmation that the value changed.
         */
        function render() {
            valueEl.textContent = count;
            applyColorClass();

            // Trigger bump animation
            valueEl.classList.remove(BUMP_CLASS);
            // Force reflow so re-adding the class always restarts the transition
            void valueEl.offsetWidth;
            valueEl.classList.add(BUMP_CLASS);

            clearTimeout(valueEl._bumpTimer);
            valueEl._bumpTimer = setTimeout(() => {
                valueEl.classList.remove(BUMP_CLASS);
            }, BUMP_DURATION);
        }

        // Button handlers
        decrementBtn.addEventListener('click', () => {
            count -= 1;
            render();
        });

        incrementBtn.addEventListener('click', () => {
            count += 1;
            render();
        });

        resetBtn.addEventListener('click', () => {
            count = 0;
            render();
        });

        // Keyboard shortcut support (+ / - / r) when not inside a text field
        document.addEventListener('keydown', e => {
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

            if (e.key === '+' || e.key === '=') {
                count += 1;
                render();
                incrementBtn.focus();
            } else if (e.key === '-') {
                count -= 1;
                render();
                decrementBtn.focus();
            } else if (e.key === 'r' || e.key === 'R') {
                count = 0;
                render();
                resetBtn.focus();
            }
        });

        // Initialise display
        render();
    }

    /**
     * Initialize all functions when DOM is ready
     */
    function init() {
        initMobileMenu();
        initSmoothScroll();
        initContactForm();
        initActiveNav();
        initLazyLoading();
        initScrollAnimations();
        initCounter();

        console.log('Website initialized successfully!');
    }

    // Run initialization when DOM is fully loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Close mobile menu on resize to desktop
            if (window.innerWidth > 768) {
                navMenu.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        }, 250);
    });

})();
