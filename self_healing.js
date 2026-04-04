// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for fade-in animations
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

// Observe elements for animation
window.addEventListener('DOMContentLoaded', () => {
    // Elements to animate on scroll
    const animateElements = document.querySelectorAll('.card, .step-card, .spiritual-icon-item, .column-text, .column-image');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Button click handlers
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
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
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Handle button actions
        const buttonText = this.textContent.trim();
        if (buttonText === 'Join Healing Session') {
            console.log('Joining healing session...');
            // Add your join session logic here
            alert('Thank you for your interest! We will contact you soon.');
        } else if (buttonText === 'Contact Us') {
            console.log('Opening contact form...');
            // Add your contact form logic here
            alert('Contact form coming soon!');
        }
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image-wrapper');
    const glowParticles = document.querySelectorAll('.glow-particle');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    glowParticles.forEach((particle, index) => {
        if (scrolled < window.innerHeight) {
            const speed = 0.2 + (index * 0.1);
            particle.style.transform = `translateY(${scrolled * speed}px)`;
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Enhanced hover effects for cards
const cards = document.querySelectorAll('.card, .step-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
    
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Counter animation for section numbers
function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Observe step numbers for counter animation
const stepNumbers = document.querySelectorAll('.step-number');
const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const number = parseInt(entry.target.textContent);
            entry.target.textContent = '0';
            animateCounter(entry.target, number, 1000);
            stepObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

stepNumbers.forEach(num => stepObserver.observe(num));

// Social media link handlers
const socialLinks = document.querySelectorAll('.social-icon');
socialLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const platform = this.getAttribute('aria-label');
        console.log(`Navigating to ${platform}...`);
        // Add your social media URLs here
        alert(`${platform} link will be added soon!`);
    });
});

// Footer links
const footerLinks = document.querySelectorAll('.footer-links a');
footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const page = this.textContent.trim();
        console.log(`Navigating to ${page} page...`);
        // Add your navigation logic here
    });
});

// Add scroll progress indicator
// const progressBar = document.createElement('div');
// progressBar.style.cssText = `
//     position: fixed;
//     top: 0;
//     left: 0;
//     height: 4px;
//     background: linear-gradient(to right, #D4AF37, #F6D6E6);
//     width: 0%;
//     z-index: 9999;
//     transition: width 0.1s ease;
// `;
// document.body.appendChild(progressBar);

// window.addEventListener('scroll', () => {
//     const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
//     const scrolled = (window.pageYOffset / windowHeight) * 100;
//     progressBar.style.width = scrolled + '%';
// });

// Log page ready
console.log('Journey of Greatness - Self Healing Page Loaded Successfully');
console.log('May you find peace and healing on your journey 🙏');
