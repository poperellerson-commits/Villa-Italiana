// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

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

// Form submission handling
const reservationForm = document.getElementById('reservationForm');

if (reservationForm) {
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic form validation
        const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'date', 'time', 'guests'];
        let isValid = true;
        
        // Clear previous error messages
        document.querySelectorAll('.error-message').forEach(msg => msg.remove());
        document.querySelectorAll('.error').forEach(field => field.classList.remove('error'));
        
        requiredFields.forEach(fieldName => {
            const field = document.getElementById(fieldName);
            if (!field.value.trim()) {
                field.classList.add('error');
                const errorMsg = document.createElement('span');
                errorMsg.classList.add('error-message');
                errorMsg.textContent = 'This field is required';
                field.parentNode.appendChild(errorMsg);
                isValid = false;
            }
        });
        
        // Email validation
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value && !emailRegex.test(email.value)) {
            email.classList.add('error');
            const errorMsg = document.createElement('span');
            errorMsg.classList.add('error-message');
            errorMsg.textContent = 'Please enter a valid email address';
            email.parentNode.appendChild(errorMsg);
            isValid = false;
        }
        
        // Date validation (no past dates)
        const dateInput = document.getElementById('date');
        const selectedDate = new Date(dateInput.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (dateInput.value && selectedDate < today) {
            dateInput.classList.add('error');
            const errorMsg = document.createElement('span');
            errorMsg.classList.add('error-message');
            errorMsg.textContent = 'Please select a future date';
            dateInput.parentNode.appendChild(errorMsg);
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Show success message
            const successDiv = document.createElement('div');
            successDiv.classList.add('success-message');
            successDiv.innerHTML = `
                <strong>Reservation Request Submitted!</strong><br>
                Thank you ${data.firstName}, we'll confirm your reservation for ${data.guests} ${data.guests === '1' ? 'guest' : 'guests'} on ${data.date} at ${data.time} within 24 hours.
            `;
            
            this.insertAdjacentElement('afterend', successDiv);
            this.reset();
            
            // Remove success message after 8 seconds
            setTimeout(() => {
                successDiv.remove();
            }, 8000);
        }
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.8s ease-out forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .menu-item, .testimonial-card, .value-card, .award-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// Set minimum date for reservation form
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
}

// Dynamic navbar background on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const navbar = document.querySelector('.navbar');
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});