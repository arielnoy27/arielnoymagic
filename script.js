// ================================
// CONFIGURATION & UTILITIES
// ================================

const config = {
    scrollOffset: 80,
    animationDuration: 600,
    notificationTimeout: 5000,
    statsAnimationDuration: 1000,
    scrollThrottleLimit: 100,
    parallaxMaxScroll: 600
};

// Debounce function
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

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        if (!inThrottle) {
            func.apply(this, arguments);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ================================
// PAGE INITIALIZATION
// ================================

document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeScrollBehavior();
    initializeTabs();
    initializeShowCards();
    initializeStats();
    initializeFAQ();
    initializeContactForm();
    initializeScrollAnimations();
    initializeGalleryLightbox();
    initializeTestimonialSlider();
    initializeScrollTopButton();
    initializeFormValidation();
    initializeVideoPlayer();
    initializeAccessibility();
    
    console.log('%c🎩 Ariel Noy - Magician & Mentalist', 'color: #f5d042; font-size: 20px; font-weight: bold;');
    console.log('%cWebsite initialized successfully', 'color: #738fa7; font-size: 14px;');
    
    document.body.classList.add('loaded');
});

// ================================
// NAVIGATION INITIALIZATION
// ================================

function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    if (!hamburger || !navMenu) return;

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', throttle(() => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, config.scrollThrottleLimit));
}

// ================================
// SCROLL BEHAVIOR
// ================================

function initializeScrollBehavior() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const offsetTop = target.offsetTop - config.scrollOffset;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active link highlight
    window.addEventListener('scroll', throttle(highlightActiveSection, config.scrollThrottleLimit));

    // Hero parallax effect
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

function highlightActiveSection() {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

function updateParallax() {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / config.parallaxMaxScroll);
    }
}

// ================================
// TABS FUNCTIONALITY
// ================================

function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length === 0) return;

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// ================================
// SHOW CARDS EXPANSION
// ================================

function initializeShowCards() {
    const showCards = document.querySelectorAll('.show-card');

    if (showCards.length === 0) return;

    showCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const isExpanded = card.classList.contains('expanded');

            showCards.forEach(otherCard => {
                otherCard.classList.remove('expanded');
            });

            if (!isExpanded) {
                card.classList.add('expanded');
            }
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.show-card')) {
            showCards.forEach(card => {
                card.classList.remove('expanded');
            });
        }
    });
}

// ================================
// STATS COUNTER ANIMATION
// ================================

function initializeStats() {
    const statsSection = document.querySelector('.about-stats');
    if (!statsSection) return;

    let statsAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateStats();
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const text = stat.textContent;
        const hasPlus = text.includes('+');
        const number = parseInt(text.replace(/\D/g, ''));

        let current = 0;
        const increment = number / 100;
        const stepTime = config.statsAnimationDuration / 100;

        const counter = setInterval(() => {
            current += increment;

            if (current >= number) {
                stat.textContent = number + (hasPlus ? '+' : '');
                clearInterval(counter);
            } else {
                stat.textContent = Math.floor(current) + (hasPlus ? '+' : '');
            }
        }, stepTime);
    });
}

// ================================
// FAQ ACCORDION
// ================================

function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    if (faqItems.length === 0) return;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                item.classList.toggle('active');
                question.setAttribute('aria-expanded', !isActive);
            });

            // Keyboard support
            question.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    question.click();
                }
            });
        }
    });
}

// ================================
// CONTACT FORM HANDLING
// ================================

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const eventType = document.getElementById('eventType').value;
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!fullName || !eventType || !email || !phone || !message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        showNotification('Thank you! I will get back to you within 24 hours.', 'success');
        contactForm.reset();
    });
}

function showNotification(message, type = 'success') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    const bgColor = type === 'success' 
        ? 'linear-gradient(135deg, #25D366, #128C7E)' 
        : 'linear-gradient(135deg, #e74c3c, #c0392b)';

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        font-size: 1rem;
    `;

    ensureAnimationStyles();
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, config.notificationTimeout);
}

// ================================
// SCROLL ANIMATIONS (Intersection Observer)
// ================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll(
        '.show-card, .testimonial-card, .feature-item, .stat, .client-item'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = `opacity ${config.animationDuration}ms ease, transform ${config.animationDuration}ms ease`;
        observer.observe(el);
    });
}

// ================================
// GALLERY LIGHTBOX
// ================================

function initializeGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (!img || !img.src || img.src.includes('placeholder')) return;

            createLightbox(img.src, img.alt);
        });
    });
}

function createLightbox(src, alt) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(7, 19, 48, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        cursor: pointer;
        animation: fadeIn 0.3s ease;
    `;

    const lightboxImg = document.createElement('img');
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxImg.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 10px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
        animation: zoomIn 0.3s ease;
    `;

    const closeBtn = document.createElement('div');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.cssText = `
        position: absolute;
        top: 30px;
        right: 30px;
        font-size: 2.5rem;
        color: var(--gold);
        cursor: pointer;
        transition: transform 0.3s ease;
    `;

    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'rotate(90deg)';
    });

    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'rotate(0deg)';
    });

    lightbox.appendChild(lightboxImg);
    lightbox.appendChild(closeBtn);
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';

    const closeLightbox = () => {
        lightbox.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            lightbox.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    };

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === closeBtn || e.target.parentElement === closeBtn) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    }, { once: true });

    ensureAnimationStyles();
}

// ================================
// TESTIMONIALS SLIDER
// ================================

function initializeTestimonialSlider() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const sliderDotsContainer = document.getElementById('sliderDots');

    if (!sliderDotsContainer || testimonialCards.length === 0) return;

    testimonialCards.forEach((card, index) => {
        const dot = document.createElement('span');
        dot.className = 'slider-dot';
        if (index === 0) dot.classList.add('active');

        dot.addEventListener('click', () => {
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            document.querySelectorAll('.slider-dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
        });

        sliderDotsContainer.appendChild(dot);
    });
}
// ================================
// TESTIMONIALS CAROUSEL - 3 VISIBLE CARDS
// ================================

function initializeTestimonialCarousel() {
    const slider = document.getElementById('testimonialsSlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    const testimonialCards = document.querySelectorAll('.testimonial-card');

    if (!slider || testimonialCards.length === 0) return;

    let currentIndex = 0;
    const totalCards = testimonialCards.length;
    const cardsToShow = 3; // Show 3 cards

    // Create indicator dots
    const maxDots = Math.ceil(totalCards / cardsToShow);
    for (let i = 0; i < maxDots; i++) {
        const dot = document.createElement('span');
        dot.className = 'indicator-dot';
        if (i === 0) dot.classList.add('active');

        dot.addEventListener('click', () => {
            currentIndex = i;
            updateCarousel();
        });

        indicatorsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll('.indicator-dot');

    function updateCarousel() {
        // Calculate the offset based on card width and gap
        const cardWidth = slider.scrollWidth / totalCards;
        const translateValue = -currentIndex * cardWidth * cardsToShow;
        slider.style.transform = `translateX(${translateValue}px)`;

        // Update active dot
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function nextSlide() {
        const maxIndex = Math.ceil(totalCards / cardsToShow) - 1;
        currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
        updateCarousel();
    }

    function prevSlide() {
        const maxIndex = Math.ceil(totalCards / cardsToShow) - 1;
        currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
        updateCarousel();
    }

    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Optional: Auto-advance carousel every 7 seconds
    let autoplayInterval;
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 7000);
    }

    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }

    startAutoplay();

    // Pause autoplay on hover
    document.querySelector('.testimonials-carousel').addEventListener('mouseenter', stopAutoplay);
    document.querySelector('.testimonials-carousel').addEventListener('mouseleave', startAutoplay);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const carousel = document.querySelector('.testimonials-carousel');
        if (carousel && carousel.matches(':hover')) {
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'ArrowRight') nextSlide();
        }
    });
}

// Call this in your DOMContentLoaded initialization:
document.addEventListener('DOMContentLoaded', () => {
    // ... other initializations ...
    initializeTestimonialCarousel();
    // ... rest of code ...
});
// ================================
// SCROLL TO TOP BUTTON
// ================================

function initializeScrollTopButton() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, var(--gold), #e0b822);
        color: var(--dark-blue);
        border: none;
        border-radius: 50%;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 5px 20px rgba(245, 208, 66, 0.3);
    `;

    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', throttle(() => {
        if (window.pageYOffset > 500) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    }, config.scrollThrottleLimit));

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollTopBtn.addEventListener('mouseenter', () => {
        scrollTopBtn.style.transform = 'translateY(-5px)';
        scrollTopBtn.style.boxShadow = '0 10px 30px rgba(245, 208, 66, 0.5)';
    });

    scrollTopBtn.addEventListener('mouseleave', () => {
        scrollTopBtn.style.transform = 'translateY(0)';
        scrollTopBtn.style.boxShadow = '0 5px 20px rgba(245, 208, 66, 0.3)';
    });
}

// ================================
// FORM VALIDATION & FEEDBACK
// ================================

function initializeFormValidation() {
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');

    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });

        input.addEventListener('input', () => {
            input.style.borderColor = 'rgba(195, 206, 218, 0.2)';
        });
    });
}

function validateInput(input) {
    if (input.hasAttribute('required') && input.value.trim() === '') {
        input.style.borderColor = '#e74c3c';
        return false;
    } else if (input.type === 'email' && input.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        input.style.borderColor = emailRegex.test(input.value) ? 'var(--gold)' : '#e74c3c';
        return emailRegex.test(input.value);
    } else if (input.value) {
        input.style.borderColor = 'var(--gold)';
        return true;
    }
    return true;
}

// ================================
// VIDEO PLAYER ENHANCEMENTS
// ================================

function initializeVideoPlayer() {
    const videoWrapper = document.querySelector('#videoTrigger');
    if (!videoWrapper) return;

    const videoIframe = videoWrapper.querySelector('iframe');
    if (!videoIframe) return;

    const videoSrc = videoIframe.src;

    videoWrapper.addEventListener('click', (e) => {
        e.preventDefault();
        createVideoLightbox(videoSrc);
    });
}

function createVideoLightbox(videoSrc) {
    const lightbox = document.createElement('div');
    lightbox.className = 'video-lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(7, 19, 48, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const content = document.createElement('div');
    content.className = 'video-lightbox-content';
    content.style.cssText = `
        position: relative;
        width: 90%;
        max-width: 1400px;
        aspect-ratio: 16/9;
        background: #000;
        border-radius: 15px;
        overflow: hidden;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8);
    `;

    const closeBtn = document.createElement('button');
    closeBtn.className = 'video-lightbox-close';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.cssText = `
        position: absolute;
        top: -50px;
        right: 0;
        background: var(--gold);
        color: var(--dark-blue);
        width: 45px;
        height: 45px;
        border-radius: 50%;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        z-index: 10001;
    `;

    const newIframe = document.createElement('iframe');
    newIframe.src = videoSrc + '?autoplay=1';
    newIframe.frameBorder = '0';
    newIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    newIframe.allowFullscreen = true;
    newIframe.style.cssText = 'width: 100%; height: 100%; border: none;';

    content.appendChild(newIframe);
    content.appendChild(closeBtn);
    lightbox.appendChild(content);
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';

    const closeLightbox = () => {
        lightbox.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            lightbox.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    };

    closeBtn.addEventListener('click', closeLightbox);
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'rotate(90deg) scale(1.1)';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'rotate(0deg) scale(1)';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    }, { once: true });

    ensureAnimationStyles();
}

// ================================
// ACCESSIBILITY ENHANCEMENTS
// ================================

function initializeAccessibility() {
    // Focus visible styles
    const style = document.createElement('style');
    style.textContent = `
        *:focus-visible {
            outline: 2px solid var(--gold);
            outline-offset: 2px;
        }

        button:focus-visible,
        a:focus-visible {
            outline: 2px solid var(--gold);
            outline-offset: 3px;
        }
    `;
    document.head.appendChild(style);

    // FAQ accessibility
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.setAttribute('tabindex', '0');
            question.setAttribute('role', 'button');
            question.setAttribute('aria-expanded', 'false');
        }
    });
}

// ================================
// ANIMATION STYLES HELPER
// ================================

function ensureAnimationStyles() {
    if (!document.getElementById('custom-animations')) {
        const style = document.createElement('style');
        style.id = 'custom-animations';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            @keyframes zoomIn {
                from { transform: scale(0.8); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ================================
// ERROR HANDLING
// ================================

window.addEventListener('error', (e) => {
    console.error('Error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled rejection:', e.reason);
});

// ================================
// BROWSER COMPATIBILITY
// ================================

if (!('IntersectionObserver' in window)) {
    console.warn('IntersectionObserver not supported');
    document.querySelectorAll('[data-animate]').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
}