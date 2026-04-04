// ==================== INITIALIZE LUCIDE ICONS ====================
document.addEventListener('DOMContentLoaded', () => {
    
    // Create floating particles in hero section
    createFloatingParticles();
    
    lucide.createIcons();
});

// ==================== NAVIGATION ====================
// Handle active navigation link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', setActiveNav);

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        else{
            window.location.assign(targetId)
        }
    });
});

// ==================== SCROLL TO TOP BUTTON ====================
const scrollToTopBtn = document.getElementById('scrollToTop');

function toggleScrollToTop() {
    if (window.pageYOffset > 500) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
}

window.addEventListener('scroll', toggleScrollToTop);

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };
    
    // Log form data (in a real application, you would send this to a server)
    console.log('Form submitted:', formData);
    
    // Show success message (you can customize this)
    alert('Thank you for your message! We will get back to you soon.');
    
    // Reset form
    contactForm.reset();
});

// ==================== CURRENT YEAR IN FOOTER ====================
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ==================== ANIMATED ELEMENTS ON SCROLL ====================
const observerOptions = {
    threshold: 0.1,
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

// Observe cards and sections for animation
const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .book-card, .timeline-step');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== PARTICLES ANIMATION ====================
function animateParticles() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const randomX = Math.random() * 20 - 10;
        const randomY = Math.random() * 20 - 10;
        
        particle.style.animation = `pulse 3s infinite ${index * 0.5}s`;
    });
}
function createFloatingParticles() {
    const heroParticles = document.querySelector('.hero-particles');
    
    if (heroParticles) {
        // Create 30 particles
        for (let i = 0; i < 800; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random position
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            
            // Random animation delay and duration
            particle.style.animationDelay = `${Math.random() * 6}s`;
            particle.style.animationDuration = `${4 + Math.random() * 4}s`;
            
            heroParticles.appendChild(particle);
        }
    }
}

//animateParticles();

// ==================== HOVER EFFECTS FOR BUTTONS ====================
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// ==================== SERVICE CARDS INTERACTION ====================
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.service-icon');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.service-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// ==================== BOOK CARDS HOVER ====================
const bookCards = document.querySelectorAll('.book-card');
bookCards.forEach(card => {
    const overlay = card.querySelector('.book-overlay');
    const img = card.querySelector('.book-cover img');
    
    card.addEventListener('mouseenter', function() {
        if (img) {
            img.style.transform = 'scale(1.05)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (img) {
            img.style.transform = 'scale(1)';
        }
    });
});

// ==================== FORM VALIDATION ====================
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() === '' && this.hasAttribute('required')) {
            this.style.borderColor = '#d4183d';
        } else {
            this.style.borderColor = 'rgba(246, 214, 230, 0.5)';
        }
    });
    
    input.addEventListener('focus', function() {
        this.style.borderColor = '#D4AF37';
    });
});

// ==================== PRELOAD IMAGES ====================
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const preloadImg = new Image();
            preloadImg.src = src;
        }
    });
}

preloadImages();

// ==================== PARALLAX EFFECT FOR HERO ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image img');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ==================== TIMELINE ICONS ANIMATION ====================
const timelineIcons = document.querySelectorAll('.timeline-icon');
timelineIcons.forEach((icon, index) => {
    setTimeout(() => {
        icon.style.opacity = '1';
        icon.style.transform = 'scale(1)';
    }, index * 200);
    
    icon.style.opacity = '0';
    icon.style.transform = 'scale(0.8)';
    icon.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Reinitialize icons after animations
setTimeout(() => {
    lucide.createIcons();
}, 100);

// ==================== SMOOTH REVEAL ON LOAD ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    lucide.createIcons();
});

// Set initial body opacity
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// ==================== PAGE NAVIGATION ====================
function pagenavigate(e,pagename){
    // e.preventDefault()
    window
    console.log(e)
    console.log("page name",pagename)
}
// ==================== CONSOLE MESSAGE ====================
// console.log('%cJourney of Greatness', 'color: #D4AF37; font-size: 24px; font-family: Playfair Display, serif;');
// console.log('%cBegin your spiritual journey with us.', 'color: #F6D6E6; font-size: 14px; font-family: Poppins, sans-serif;');
