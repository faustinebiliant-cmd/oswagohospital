// ============================================
// FILE: main.js
// WEBSITE: OSWAGO Hospital
// DESCRIPTION: All JavaScript functionality
// ============================================

// ============================================
// EMAILJS CONFIGURATION
// ============================================

const EMAILJS_PUBLIC_KEY = '5k-vupWL2KM9y4WA0';
const EMAILJS_SERVICE_ID = 'service_mhv0dou';

// Template IDs
const TEMPLATE_APPOINTMENT = 'template_lv74pmn';
const TEMPLATE_CONTACT = 'template_fxgd4sk'

// ============================================
// SECTION 1: HAMBURGER MENU
// Toggles the mobile menu on/off when clicking
// the hamburger icon
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        document.addEventListener('click', function(event) {
            const isClickInside = navLinks.contains(event.target) || hamburger.contains(event.target);
            if (!isClickInside) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }
});


// ============================================
// SECTION 2: FAQ ACCORDION (+ and - icons)
// Click a question to expand/collapse the
// answer. Changes + to - when open
// ============================================
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    if (!faqItem) return;

    const icon = faqItem.querySelector('.faq-icon');
    const isActive = faqItem.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach(function(item) {
        if (item !== faqItem) {
            item.classList.remove('active');
            const otherIcon = item.querySelector('.faq-icon');
            if (otherIcon) otherIcon.textContent = '+';
        }
    });

    if (isActive) {
        faqItem.classList.remove('active');
        if (icon) icon.textContent = '+';
    } else {
        faqItem.classList.add('active');
        if (icon) icon.textContent = '−';
    }
}


// ============================================
// SECTION 3: LIGHTBOX GALLERY
// ============================================

// --- 3a: Image Array ---
const galleryImages = [
    'images/hospita-exterior.jpg',
    'images/hospital-interior.webp',
    'images/medical-team.webp',
    'images/medical-equipment.jpg',
    'images/consultation.jfif',
    'images/pharmacy.jfif',
    'images/reception.jfif',
    'images/ambulance.jpg'
];

let currentImageIndex = 0;
let lightboxOpen = false;

// --- 3b: Open Lightbox ---
function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const imageCounter = document.getElementById('image-counter');

    if (index < 0 || index >= galleryImages.length) {
        return;
    }

    currentImageIndex = index;
    lightboxImage.src = galleryImages[currentImageIndex];
    lightboxImage.alt = 'Gallery image ' + (currentImageIndex + 1);

    if (imageCounter) {
        imageCounter.textContent = (currentImageIndex + 1) + ' of ' + galleryImages.length;
    }

    lightbox.classList.add('active');
    lightboxOpen = true;
    document.body.style.overflow = 'hidden';
}

// --- 3c: Close Lightbox ---
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    lightboxOpen = false;
    document.body.style.overflow = 'auto';
}

// --- 3d: Change Image ---
function changeImage(direction) {
    let newIndex = currentImageIndex + direction;

    if (direction === 1 && newIndex >= galleryImages.length) {
        closeLightbox();
        return;
    }

    if (direction === -1 && newIndex < 0) {
        closeLightbox();
        return;
    }

    openLightbox(newIndex);
}

// --- 3e: Keyboard Shortcuts for Lightbox ---
document.addEventListener('keydown', function(event) {
    if (!lightboxOpen) return;

    if (event.key === 'Escape') {
        closeLightbox();
    } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        changeImage(-1);
    } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        changeImage(1);
    }
});

// --- 3f: Close Lightbox when clicking on overlay ---
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.addEventListener('click', function(event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });
    }
});


// ============================================
// CONTACT FORM (EmailJS)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!firstName || !lastName || !email || !message) {
                alert('⚠️ Please fill in all required fields.');
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert('⚠️ Please enter a valid email address.');
                return;
            }

            if (typeof emailjs === 'undefined') {
                alert('⚠️ Email service is not loaded.');
                return;
            }

            emailjs.init(EMAILJS_PUBLIC_KEY);

            emailjs.send(EMAILJS_SERVICE_ID, TEMPLATE_CONTACT, {
                firstName: firstName,
                lastName: lastName,
                email: email,
                message: message
            })
            .then(function(response) {
                alert('✅ Your message has been sent successfully!');
                contactForm.reset();
            })
            .catch(function(error) {
                console.error('EmailJS Error:', error);
                alert('❌ Failed to send message. Please try again.');
            });
        });
    }
});


// ============================================
// SECTION 5: STAR RATING (Testimonials)
// Handles the star rating selection
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('rating');

    if (stars.length > 0) {
        stars.forEach(function(star) {
            star.addEventListener('mouseenter', function() {
                const value = parseInt(this.getAttribute('data-value'));
                highlightStars(value);
            });

            star.addEventListener('mouseleave', function() {
                const selected = parseInt(ratingInput.value) || 0;
                highlightStars(selected);
            });

            star.addEventListener('click', function() {
                const value = parseInt(this.getAttribute('data-value'));
                ratingInput.value = value;
                highlightStars(value);
            });
        });
    }

    function highlightStars(value) {
        stars.forEach(function(star) {
            const starValue = parseInt(star.getAttribute('data-value'));
            if (starValue <= value) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }
});


// ============================================
// SECTION 6: TESTIMONIAL FORM SUBMISSION (EmailJS)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const testimonialForm = document.getElementById('testimonialForm');
    
    if (testimonialForm) {
        testimonialForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const name = document.getElementById('testimonialName').value.trim();
            const email = document.getElementById('testimonialEmail').value.trim();
            const experience = document.getElementById('testimonialExperience').value.trim();
            const rating = document.getElementById('rating').value;
            
            if (!name || !experience || rating === '0') {
                alert('⚠️ Please fill in all required fields and select a rating.');
                return;
            }
            
            if (typeof emailjs === 'undefined') {
                alert('⚠️ Email service is not loaded. Please check your internet connection.');
                return;
            }
            
            emailjs.init(EMAILJS_PUBLIC_KEY);
            
            // Send ALL variables (empty ones included)
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                formType: 'Testimonial',
                fullName: name,
                email: email,
                phone: '',
                experience: experience,
                rating: rating,
                message: '',
                service: '',
                date: '',
                time: '',
                gender: '',
                age: '',
                notes: ''
            })
            .then(function(response) {
                alert('✅ Thank you for your testimonial!');
                testimonialForm.reset();
                document.querySelectorAll('.star').forEach(function(star) {
                    star.classList.remove('active');
                });
                document.getElementById('rating').value = '0';
            })
            .catch(function(error) {
                console.error('EmailJS Error:', error);
                alert('❌ Failed to send. Please try again.');
            });
        });
    }
});


// ============================================
// SECTION 7: SMOOTH SCROLL ANIMATIONS
// Adds fade-up animation when elements
// scroll into view
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(function(element) {
        observer.observe(element);
    });
});


// ============================================
// SECTION 8: ACTIVE NAVIGATION LINK
// Highlights the current page in the nav
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(function(link) {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});


// ============================================
// END OF main.js
// ============================================