/**
 * Khan Cloth Landing Page - Enhanced JavaScript
 * Provides smooth interactions, animations, and performance optimizations
 */

// ============================================
// 1. SMOOTH SCROLLING & NAVIGATION
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for sticky nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Update active navigation state
                updateActiveNav(href);
            }
        });
    });
}

function updateActiveNav(href) {
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === href) {
            link.classList.add('active');
        }
    });
}

// ============================================
// 2. SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.feature-card, .product-card, .testimonial');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        });

        reveals.forEach(element => {
            element.classList.add('scroll-reveal');
            revealObserver.observe(element);
        });
    }
}

// ============================================
// 3. LAZY LOADING FOR IMAGES
// ============================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// ============================================
// 4. BUTTON CLICK HANDLERS
// ============================================
function initButtonHandlers() {
    const buttons = document.querySelectorAll('button');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            // Remove ripple after animation
            setTimeout(() => ripple.remove(), 600);

            // Log button action (for analytics/tracking)
            console.log('Button clicked:', this.textContent.trim());
        });

        // Keyboard accessibility
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// ============================================
// 5. NAVIGATION ACTIVE STATE ON SCROLL
// ============================================
function initNavActivation() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    const sections = document.querySelectorAll('section, header');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// 6. PERFORMANCE MONITORING
// ============================================
function logPerformanceMetrics() {
    // Only in production with analytics
    if (window.performance && window.performance.timing) {
        window.addEventListener('load', () => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

            console.log('Performance Metrics:');
            console.log('- Page Load Time:', pageLoadTime + 'ms');
            console.log('- DOM Content Loaded:', perfData.domContentLoadedEventEnd - perfData.navigationStart + 'ms');
            console.log('- Time to First Paint:', (perfData.responseEnd - perfData.navigationStart) + 'ms');
        });
    }
}

// ============================================
// 7. FORM VALIDATION (if forms are added)
// ============================================
function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    input.classList.add('error');
                    isValid = false;
                } else {
                    input.classList.remove('error');
                }
            });

            if (!isValid) {
                e.preventDefault();
                console.log('Form validation failed');
            }
        });
    });
}

// ============================================
// 8. ACCESSIBILITY: FOCUS VISIBLE
// ============================================
function initAccessibility() {
    // Track keyboard vs mouse usage for better focus visibility
    let isKeyboardUser = false;

    document.addEventListener('keydown', () => {
        isKeyboardUser = true;
        document.body.classList.add('keyboard-user');
    });

    document.addEventListener('mousedown', () => {
        isKeyboardUser = false;
        document.body.classList.remove('keyboard-user');
    });

    // Ensure skip link works
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector('#main-content');
            if (target) {
                target.focus();
                target.scrollIntoView();
            }
        });
    }
}

// ============================================
// 9. INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================
function initCountUpAnimation() {
    const stats = document.querySelectorAll('[data-count]');

    if ('IntersectionObserver' in window) {
        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const finalCount = parseInt(element.dataset.count);
                    animateCount(element, finalCount);
                    countObserver.unobserve(element);
                }
            });
        });

        stats.forEach(stat => countObserver.observe(stat));
    }
}

function animateCount(element, target) {
    let current = 0;
    const increment = target / 30;
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.dataset.suffix || '');
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(current) + (element.dataset.suffix || '');
        }
    }, 30);
}

// ============================================
// 10. INITIALIZE ALL ON DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScroll();
    initScrollReveal();
    initLazyLoading();
    initButtonHandlers();
    initNavActivation();
    initAccessibility();
    initFormValidation();
    initCountUpAnimation();
    logPerformanceMetrics();

    console.log('Khan Cloth Landing Page - Initialized');
});

// ============================================
// 11. SERVICE WORKER REGISTRATION (Optional)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker registration failed, app still works
        });
    });
}

// ============================================
// 12. UTILITY: DEBOUNCE FUNCTION
// ============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Use debounce for resize events
window.addEventListener('resize', debounce(() => {
    console.log('Window resized');
}, 250));
