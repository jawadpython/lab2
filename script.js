// Particle Background System
class ParticleSystem {
    constructor(container) {
        this.container = container;
        this.particles = [];
        this.particleCount = 50;
        this.init();
    }

    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const colors = [
            'rgba(0, 240, 255, 0.5)',
            'rgba(0, 255, 136, 0.5)',
            'rgba(176, 38, 255, 0.5)'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = color;
        particle.style.boxShadow = `0 0 ${size * 3}px ${color}`;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        
        this.container.appendChild(particle);
        this.particles.push(particle);
    }
}

// Initialize particle system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        new ParticleSystem(particlesContainer);
    }
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: Unobserve after animation to improve performance
            // revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Modal for Results Download
const downloadBtn = document.getElementById('downloadBtn');
const downloadModal = document.getElementById('downloadModal');
const modalClose = document.getElementById('modalClose');
const modalForm = document.querySelector('.modal-form');

if (downloadBtn && downloadModal) {
    downloadBtn.addEventListener('click', () => {
        downloadModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
}

if (modalClose && downloadModal) {
    modalClose.addEventListener('click', () => {
        downloadModal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    });
}

// Close modal when clicking outside
if (downloadModal) {
    downloadModal.addEventListener('click', (e) => {
        if (e.target === downloadModal) {
            downloadModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && downloadModal && downloadModal.classList.contains('active')) {
        downloadModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Handle modal form submission (demo only)
if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Demo functionality - show success message
        const formData = new FormData(modalForm);
        const dossier = formData.get('dossier');
        
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
            background: linear-gradient(135deg, rgba(0, 240, 255, 0.2) 0%, rgba(0, 255, 136, 0.2) 100%);
            border: 1px solid rgba(0, 255, 136, 0.5);
            border-radius: 10px;
            padding: 1.5rem;
            margin-top: 1rem;
            text-align: center;
            color: #00ff88;
            font-weight: 600;
        `;
        successMessage.innerHTML = `
            <p>✓ Demande traitée avec succès!</p>
            <p style="font-size: 0.9rem; margin-top: 0.5rem; opacity: 0.8;">
                Numéro de dossier: ${dossier}<br>
                <small style="font-size: 0.8rem; opacity: 0.7;">(Démonstration - Aucune donnée réelle)</small>
            </p>
        `;
        
        // Remove existing success message if any
        const existingMessage = modalForm.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        successMessage.className = 'success-message';
        modalForm.appendChild(successMessage);
        
        // Reset form after 3 seconds
        setTimeout(() => {
            modalForm.reset();
            successMessage.remove();
        }, 5000);
    });
}

// Appointment Form Handling (demo only)
const appointmentForm = document.querySelector('.appointment-form');
if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(appointmentForm);
        const nom = formData.get('nom');
        const service = formData.get('service');
        
        // Create success notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, rgba(0, 240, 255, 0.2) 0%, rgba(0, 255, 136, 0.2) 100%);
            border: 1px solid rgba(0, 255, 136, 0.5);
            border-radius: 15px;
            padding: 1.5rem 2rem;
            color: #00ff88;
            font-weight: 600;
            z-index: 3000;
            box-shadow: 0 10px 40px rgba(0, 255, 136, 0.3);
            animation: slideInRight 0.3s ease;
            max-width: 400px;
        `;
        notification.innerHTML = `
            <p style="margin-bottom: 0.5rem;">✓ Demande envoyée avec succès!</p>
            <p style="font-size: 0.9rem; opacity: 0.8;">
                Merci ${nom}, votre demande pour ${service} a été enregistrée.<br>
                <small style="font-size: 0.8rem; opacity: 0.7;">(Démonstration - Aucune donnée réelle)</small>
            </p>
        `;
        
        document.body.appendChild(notification);
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
        
        // Reset form
        appointmentForm.reset();
    });
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 240, 255, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Set minimum date for appointment form to today
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Add floating animation to service cards on hover
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Initialize all animations when page loads
window.addEventListener('load', () => {
    // Trigger initial reveal for elements in viewport
    revealElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            element.classList.add('active');
        }
    });
});

