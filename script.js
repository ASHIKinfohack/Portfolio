// ==================== Mobile Menu Toggle ============================
const menuIcon = document.querySelector(".menu-icon");
const navlist = document.querySelector(".navlist");
const overlay = document.querySelector(".overlay");
const body = document.body;

if (menuIcon) {
    menuIcon.addEventListener("click", () => {
        menuIcon.classList.toggle("active");
        navlist.classList.toggle("active");
        body.classList.toggle("open");
        
        // Update aria-expanded for accessibility
        const isExpanded = menuIcon.classList.contains("active");
        menuIcon.setAttribute("aria-expanded", isExpanded);
    });
}

// Close menu when clicking on overlay
if (overlay) {
    overlay.addEventListener("click", () => {
        menuIcon.classList.remove("active");
        navlist.classList.remove("active");
        body.classList.remove("open");
        menuIcon.setAttribute("aria-expanded", "false");
    });
}

// Close menu when clicking on nav links
if (navlist) {
    navlist.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            menuIcon.classList.remove("active");
            navlist.classList.remove("active");
            body.classList.remove("open");
            menuIcon.setAttribute("aria-expanded", "false");
        }
    });
}

// ==================== Header Scroll Effect ============================
const header = document.querySelector(".header");
let lastScroll = 0;

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
    
    lastScroll = currentScroll;
});

// ==================== Rotate Text Animation (Removed) ============================
// Rotating text feature has been removed

// ==================== About Section Tabs ============================
const aboutButtons = document.querySelectorAll('.about-btn button');
const aboutContents = document.querySelectorAll('.content-btn .content');

if (aboutButtons.length > 0 && aboutContents.length > 0) {
    aboutButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            aboutButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            
            // Hide all contents
            aboutContents.forEach(content => {
                content.style.display = 'none';
                content.setAttribute('hidden', 'true');
            });
            
            // Add active class to clicked button
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');
            
            // Show corresponding content
            if (aboutContents[index]) {
                aboutContents[index].style.display = 'block';
                aboutContents[index].removeAttribute('hidden');
            }
        });
    });
}

// ==================== Portfolio Filter (MixItUp) ============================
let mixer;
if (document.querySelector('.portfolio-gallery')) {
    mixer = mixitup('.portfolio-gallery', {
        selectors: {
            target: '.portfolio-box'
        },
        animation: {
            duration: 400,
            easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)'
        },
        load: {
            filter: 'all'
        }
    });
    
    // Update active state for filter buttons
    const filterButtons = document.querySelectorAll('.fillter-buttons button');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => {
                btn.classList.remove('mixitup-control-active');
                btn.setAttribute('aria-selected', 'false');
            });
            button.classList.add('mixitup-control-active');
            button.setAttribute('aria-selected', 'true');
        });
    });
}

// ==================== Swiper Initialization ============================
let swiper;
if (document.querySelector(".mySwiper")) {
    swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        speed: 800,
        effect: 'slide',
        grabCursor: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
            reverseDirection: false
        },
        navigation: {
            nextEl: ".milestone-nav-next",
            prevEl: ".milestone-nav-prev",
        },
        pagination: {
            el: ".milestone-pagination",
            clickable: true,
            dynamicBullets: true,
            dynamicMainBullets: 3,
            renderBullet: function (index, className) {
                return '<span class="' + className + ' milestone-bullet"><i class="bx bx-circle"></i></span>';
            },
        },
        scrollbar: {
            el: ".milestone-scrollbar",
            hide: false,
            draggable: true,
        },
        breakpoints: {
            576: {
                slidesPerView: 1,
                spaceBetween: 20
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 25
            },
            992: {
                slidesPerView: 2,
                spaceBetween: 30
            },
            1200: {
                slidesPerView: 3,
                spaceBetween: 30
            }
        },
        keyboard: {
            enabled: true,
            onlyInViewport: true
        },
        mousewheel: {
            invert: false,
            sensitivity: 1,
            forceToAxis: true
        },
        a11y: {
            prevSlideMessage: 'Previous milestone',
            nextSlideMessage: 'Next milestone',
            paginationBulletMessage: 'Go to milestone {{index}}'
        },
        on: {
            init: function() {
                // Add animation to active slide
                const activeSlide = this.slides[this.activeIndex];
                if (activeSlide) {
                    activeSlide.classList.add('swiper-slide-active-animated');
                }
            },
            slideChange: function() {
                // Animate cards on slide change
                this.slides.forEach((slide, index) => {
                    slide.classList.remove('swiper-slide-active-animated');
                    const card = slide.querySelector('.card');
                    if (card) {
                        card.style.transform = 'scale(0.95)';
                    }
                    if (index === this.activeIndex) {
                        slide.classList.add('swiper-slide-active-animated');
                        const activeCard = slide.querySelector('.card');
                        if (activeCard) {
                            setTimeout(() => {
                                activeCard.style.transform = 'scale(1)';
                            }, 100);
                        }
                    }
                });
            },
            slideChangeTransitionStart: function() {
                // Add transition effect
                this.slides.forEach(slide => {
                    const card = slide.querySelector('.card');
                    if (card) {
                        card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
                    }
                });
            }
        }
    });
    
    // Add hover pause functionality
    const swiperContainer = document.querySelector(".mySwiper");
    if (swiperContainer) {
        swiperContainer.addEventListener('mouseenter', () => {
            swiper.autoplay.stop();
        });
        swiperContainer.addEventListener('mouseleave', () => {
            swiper.autoplay.start();
        });
    }
}

// ==================== Skills Progress Animation ============================
const skillsSection = document.querySelector('.skills');
const skillCounters = document.querySelectorAll('.counter span');
const progressBars = document.querySelectorAll('.outer-circle svg circle');
let skillsAnimated = false;

function animateSkills() {
    if (skillsAnimated || !skillsSection) return;
    
    const sectionTop = skillsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (sectionTop < windowHeight - 100) {
        skillsAnimated = true;
        
        skillCounters.forEach((counter, index) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const progressBar = progressBars[index];
            
            if (!progressBar || !target) return;
            
            // Calculate stroke-dashoffset
            const circumference = 2 * Math.PI * 75; // radius = 75
            const offset = circumference - (circumference * target) / 100;
            
            // Animate progress bar
            progressBar.style.strokeDashoffset = offset;
            progressBar.style.transition = 'stroke-dashoffset 2s ease';
            
            // Animate counter
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 30);
        });
    }
}

// Throttled scroll listener for performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(animateSkills);
});

// Initial check
animateSkills();

// ==================== Scroll to Top Button ============================
const progressButton = document.getElementById('progress');

function updateScrollProgress() {
    const scrollProgress = progressButton;
    if (!scrollProgress) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    
    if (scrollTop > 300) {
        scrollProgress.style.display = 'grid';
    } else {
        scrollProgress.style.display = 'none';
    }
    
    // Update conic gradient background
    scrollProgress.style.background = `conic-gradient(from 0deg, var(--primary-color) ${scrollPercentage}%, rgba(138, 43, 226, 0.2) ${scrollPercentage}%)`;
}

if (progressButton) {
    progressButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress();
}

// ==================== Active Menu Link on Scroll ============================
const menuLinks = document.querySelectorAll('header .navlist a');
const sections = document.querySelectorAll('section[id]');

function updateActiveMenu() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            menuLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        updateActiveMenu();
        updateScrollProgress();
    });
});

// Initial active menu
updateActiveMenu();

// ==================== Smooth Scroll for Anchor Links ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || !href) return;
        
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

// ==================== ScrollReveal Animation ============================
if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal({
        distance: '30px',
        duration: 1000,
        delay: 100,
        reset: false,
        mobile: true,
        easing: 'cubic-bezier(0.5, 0, 0, 1)',
        viewFactor: 0.1,
        viewOffset: { top: 0, right: 0, bottom: 0, left: 0 }
    });
    
    // Ensure elements are visible before animation
    const revealElements = document.querySelectorAll('.allServices, .portfolio-gallery, .blog-box, .servicesItem, .portfolio-box, .card');
    revealElements.forEach(el => {
        if (el) {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
        }
    });
    
    ScrollReveal().reveal('.hero-info, .main-text, .proposal, .heading', {
        origin: 'top',
        interval: 100,
        beforeReveal: function(el) {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
        }
    });
    
    ScrollReveal().reveal('.about-img, .fillter-buttons, .contact-info', {
        origin: 'left',
        interval: 100,
        beforeReveal: function(el) {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
        }
    });
    
    ScrollReveal().reveal('.about-content, .skills', {
        origin: 'right',
        interval: 100,
        beforeReveal: function(el) {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
        }
    });
    
    ScrollReveal().reveal('.allServices, .portfolio-gallery, .blog-box, footer, .img-hero', {
        origin: 'bottom',
        interval: 100,
        beforeReveal: function(el) {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
        }
    });
}

// ==================== Form Handling ============================
const contactForm = document.querySelector('#contact form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const email = formData.get('email') || 'ashikkadhar.2020@gmail.com';
        const firstName = formData.get('firstName') || '';
        const lastName = formData.get('lastName') || '';
        const message = formData.get('message') || '';
        
        // Create mailto link
        const subject = encodeURIComponent(`Contact from ${firstName} ${lastName}`);
        const body = encodeURIComponent(`Name: ${firstName} ${lastName}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoLink = `mailto:ashikkadhar.2020@gmail.com?subject=${subject}&body=${body}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message (optional)
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="bx bx-check"></i> Message Sent!';
        submitButton.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        setTimeout(() => {
            submitButton.innerHTML = originalText;
            submitButton.style.background = '';
            contactForm.reset();
        }, 3000);
    });
}

// ==================== Lazy Loading Images ============================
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

// ==================== Performance Optimization ============================
// Debounce function for scroll events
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

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimize window resize
window.addEventListener('resize', throttle(() => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 991) {
        menuIcon.classList.remove('active');
        navlist.classList.remove('active');
        body.classList.remove('open');
        menuIcon.setAttribute('aria-expanded', 'false');
    }
}, 250));

// ==================== Keyboard Navigation ============================
document.addEventListener('keydown', (e) => {
    // Close menu on Escape key
    if (e.key === 'Escape' && body.classList.contains('open')) {
        menuIcon.classList.remove('active');
        navlist.classList.remove('active');
        body.classList.remove('open');
        menuIcon.setAttribute('aria-expanded', 'false');
    }
});

// ==================== Floating Icons Animation ============================
const floatingIcons = document.querySelectorAll('.floating-icon');
if (floatingIcons.length > 0) {
    floatingIcons.forEach((icon, index) => {
        // Add random delay and duration for more natural movement
        const randomDelay = Math.random() * 5;
        const randomDuration = 15 + Math.random() * 10;
        
        icon.style.animationDelay = `${randomDelay}s`;
        icon.style.animationDuration = `${randomDuration}s`;
        
        // Add hover interaction
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'scale(1.2)';
            icon.style.color = 'rgba(99, 102, 241, 0.4)';
            icon.style.transition = 'all 0.3s ease';
        });
        
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'scale(1)';
            icon.style.color = 'rgba(99, 102, 241, 0.15)';
        });
    });
}

// ==================== Section Icons Animation ============================
const sectionIcons = document.querySelectorAll('.section-icon');
if (sectionIcons.length > 0) {
    sectionIcons.forEach((icon, index) => {
        // Stagger animation delays
        icon.style.animationDelay = `${index * 0.5}s`;
        
        // Add parallax effect on scroll
        window.addEventListener('scroll', () => {
            const rect = icon.getBoundingClientRect();
            const scrollProgress = (window.innerHeight - rect.top) / window.innerHeight;
            
            if (scrollProgress > 0 && scrollProgress < 1) {
                const moveY = (scrollProgress - 0.5) * 50;
                icon.style.transform = `translateY(${moveY}px)`;
            }
        });
    });
}

// ==================== Service Icons Interactive Animation ============================
const serviceItems = document.querySelectorAll('.servicesItem');
if (serviceItems.length > 0) {
    serviceItems.forEach((item, index) => {
        const icon = item.querySelector('.icon-services i');
        const ripple = item.querySelector('.icon-ripple');
        
        if (icon) {
            item.addEventListener('mouseenter', () => {
                icon.style.animation = 'pulseIcon 1s infinite ease-in-out';
            });
            
            item.addEventListener('mouseleave', () => {
                icon.style.animation = '';
            });
        }
        
        // Add click ripple effect
        if (ripple) {
            item.addEventListener('click', (e) => {
                const rect = item.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                ripple.style.left = `${x}px`;
                ripple.style.top = `${y}px`;
                ripple.style.animation = 'none';
                
                setTimeout(() => {
                    ripple.style.animation = 'ripple 0.6s ease-out';
                }, 10);
            });
        }
    });
}

// ==================== Heading Icons Animation ============================
const headingIcons = document.querySelectorAll('.heading-with-icon i');
if (headingIcons.length > 0) {
    headingIcons.forEach((icon, index) => {
        // Stagger animation
        icon.style.animationDelay = `${index * 0.2}s`;
        
        // Add scroll reveal animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    icon.style.animation = 'pulseIcon 2s infinite ease-in-out';
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(icon);
    });
}

// ==================== Hero Badge Animation ============================
const heroBadge = document.querySelector('.hero-badge');
if (heroBadge) {
    const badgeIcon = heroBadge.querySelector('i');
    
    // Add continuous pulse animation
    if (badgeIcon) {
        setInterval(() => {
            badgeIcon.style.transform = 'scale(1.1)';
            setTimeout(() => {
                badgeIcon.style.transform = 'scale(1)';
            }, 200);
        }, 2000);
    }
}

// ==================== Enhanced Scroll Animations ============================
function animateOnScroll() {
    const elements = document.querySelectorAll('.servicesItem, .portfolio-box, .card');
    
    elements.forEach((element, index) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.visibility = 'visible';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initial animation setup - ensure elements are visible
const animatedElements = document.querySelectorAll('.servicesItem, .portfolio-box, .card');
animatedElements.forEach((element) => {
    // Keep elements visible but with initial transform
    element.style.opacity = '1';
    element.style.visibility = 'visible';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        animateOnScroll();
        updateActiveMenu();
        updateScrollProgress();
    });
});

// Initial call
animateOnScroll();

// ==================== Icon Parallax Effect (Subtle) ============================
function updateIconParallax() {
    const icons = document.querySelectorAll('.section-icon');
    const scrollY = window.pageYOffset;
    
    icons.forEach((icon, index) => {
        // Only apply subtle parallax to section icons, not floating icons (they have CSS animations)
        const speed = 0.1 + (index % 2) * 0.05;
        const yPos = -(scrollY * speed);
        // Preserve the original transform from CSS animation
        const currentTransform = window.getComputedStyle(icon).transform;
        if (currentTransform && currentTransform !== 'none') {
            // Combine with parallax
            icon.style.transform = `${currentTransform} translateY(${yPos}px)`;
        } else {
            icon.style.transform = `translateY(${yPos}px)`;
        }
    });
}

// Only apply parallax on larger screens
if (window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(() => {
            updateIconParallax();
        });
    });
}

// ==================== Console Message ============================
console.log('%c👋 Welcome to Ashik Kadhar\'s Portfolio!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cAI & ML Engineer | Data Analyst', 'color: #8b5cf6; font-size: 14px; font-weight: 600;');
console.log('%cBuilt with passion and attention to detail.', 'color: #06b6d4; font-size: 12px;');
