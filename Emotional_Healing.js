// Emotional Healing Page JavaScript

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Create floating particles in hero section
    createFloatingParticles();
    
    // Add smooth scroll behavior
    addSmoothScroll();
    
    // Add button click handlers
    addButtonHandlers();
    
    // Add scroll animations
    addScrollAnimations();
    
});

// Create floating golden particles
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

// Add smooth scrolling for anchor links
function addSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                
                const target = document.querySelector(href);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add button click handlers
function addButtonHandlers() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            
            // Handle different button actions
            if (buttonText.includes('Start') || buttonText.includes('Join')) {
                // Show alert for booking
                alert('Thank you for your interest! Our booking system will be available soon. Please contact us directly for appointments.');
            } else if (buttonText.includes('Contact')) {
                // You can add a modal or redirect to contact form
                alert('Contact Us:\n\nEmail: hello@journeyofgreatness.com\nPhone: +1 (555) 123-4567\n\nWe look forward to hearing from you!');
            }
        });
    });
}

// Add scroll animations for elements
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe cards and sections
    const animatedElements = document.querySelectorAll('.icon-card, .step-card, .flow-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add parallax effect to hero section (optional enhancement)
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection && scrolled < window.innerHeight) {
        const particles = document.querySelector('.hero-particles');
        if (particles) {
            particles.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }
});

// Add hover effect enhancement for cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.icon-card, .step-card, .flow-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
});

// Social media link handlers
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const platform = this.getAttribute('aria-label');
        alert(`Visit our ${platform} page!\n\nOur social media profiles will be linked here.`);
    });
});

// Add footer link handlers
document.querySelectorAll('.footer-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') {
            e.preventDefault();
            alert('This page is coming soon!');
        }
    });
});

// Console message
console.log('%c🧘‍♀️ Journey of Greatness - Emotional Healing 💖', 'font-size: 20px; color: #D4AF37; font-weight: bold;');
console.log('%cWelcome to your emotional healing journey!', 'font-size: 14px; color: #F6D6E6;');
