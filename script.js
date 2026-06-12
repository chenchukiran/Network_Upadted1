// ============================================
// PREMIUM ULTRA LOADER - SIMPLE & RELIABLE
// ============================================

(function() {
    'use strict';
    
    // Wait for DOM to be ready
    const initLoader = () => {
        const loader = document.getElementById('loader');
        const percentage = document.getElementById('percentage');
        const progress = document.querySelector('.progress');
        
        if (!loader || !percentage || !progress) {
            console.error('Loader: Elements not found. Loader will not work.');
            return;
        }
        
        console.log('Loader: Initialized successfully');
        
        // Ensure loader is visible
        loader.style.display = 'flex';
        loader.style.opacity = '1';
        progress.style.width = '0%';
        percentage.textContent = '0%';
        
        let currentProgress = 0;
        let loaderActive = true;
        
        // Simulate progress
        const progressTimer = setInterval(() => {
            if (currentProgress < 85) {
                currentProgress += Math.random() * 15;
            }
            currentProgress = Math.min(currentProgress, 90);
            
            percentage.textContent = Math.floor(currentProgress) + '%';
            progress.style.width = currentProgress + '%';
        }, 500);
        
        // Complete on window load
        const completeLoader = () => {
            if (!loaderActive) return;
            loaderActive = false;
            
            clearInterval(progressTimer);
            currentProgress = 100;
            percentage.textContent = '100%';
            progress.style.width = '100%';
            
            setTimeout(() => {
                loader.classList.add('hide');
                console.log('Loader: Hidden');
            }, 700);
        };
        
        // Listen for page load
        window.addEventListener('load', completeLoader);
        
        // Timeout safety net (10 seconds)
        setTimeout(() => {
            if (loaderActive) {
                clearInterval(progressTimer);
                completeLoader();
            }
        }, 10000);
    };
    
    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLoader);
    } else {
        initLoader();
    }
})();

// ============================================

// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    htmlElement.classList.add('dark-mode');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        htmlElement.classList.toggle('dark-mode');
        const theme = htmlElement.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
    });
}

// Hamburger Menu - ROBUST VERSION
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-menu a");
const mobileBtn = document.querySelector(".mobile-btn");

console.log('Hamburger:', hamburger);
console.log('Nav Menu:', navMenu);
console.log('Nav Links:', navLinks.length);

// Toggle menu on hamburger click
if (hamburger && navMenu) {
    hamburger.addEventListener("click", (e) => {
        e.stopPropagation();
        console.log('Hamburger clicked');
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
}

// Close menu when clicking nav links
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log('Link clicked');
        if (hamburger) hamburger.classList.remove("active");
        if (navMenu) navMenu.classList.remove("active");
    });
});

// Close menu when clicking mobile button
if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
        console.log('Mobile button clicked');
        if (hamburger) hamburger.classList.remove("active");
        if (navMenu) navMenu.classList.remove("active");
    });
}

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (navMenu && navMenu.classList.contains("active")) {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }
    }
});

// Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".hero-content,.hero-image,.feature-card,.plan-card,.testimonial-card,.contact-section"
).forEach(el => {
    observer.observe(el);
});

// Plan Selection Modal
function openPlanModal(planType) {
    const modal = document.getElementById('planModal');
    const planText = document.getElementById('planModalText');
    
    const plans = {
        'Basic': 'Basic Fiber - ₹499/month - 50 Mbps Speed',
        'Premium': 'Premium Fiber - ₹799/month - 100 Mbps Speed',
        'Gaming': 'Gaming Fiber - ₹1499/month - 300 Mbps Speed',
        'Hero': 'Select your premium fiber plan'
    };
    
    planText.textContent = plans[planType] || 'Select your fiber plan';
    modal.classList.add('show');
}

function closeModal() {
    document.getElementById('planModal').classList.remove('show');
    document.getElementById('successModal').classList.remove('show');
}

function submitPlanForm(event) {
    event.preventDefault();
    
    const planForm = document.getElementById('planForm');
    const name = planForm.querySelector('input[type="text"]').value;
    const email = planForm.querySelector('input[type="email"]').value;
    const phone = planForm.querySelector('input[type="tel"]').value;
    
    // Here you would typically send this data to a server
    console.log('Plan form submitted:', { name, email, phone });
    
    // Close plan modal and show success
    document.getElementById('planModal').classList.remove('show');
    showSuccessMessage('Plan confirmed! We will contact you shortly.');
    
    // Reset form
    planForm.reset();
}

// Contact Form
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const phone = form.querySelector('input[type="tel"]').value;
    const message = form.querySelector('textarea').value;
    
    // Here you would typically send this data to a server
    console.log('Contact form submitted:', { name, email, phone, message });
    
    showSuccessMessage('Your message has been sent successfully. We will contact you within 24 hours!');
    form.reset();
});

function showSuccessMessage(message) {
    const successModal = document.getElementById('successModal');
    const messageElement = document.getElementById('successMessage');
    messageElement.textContent = message;
    successModal.classList.add('show');
    
    // Auto close after 3 seconds
    setTimeout(() => {
        successModal.classList.remove('show');
    }, 3000);
}

// Handle Contact Form Submission
function handleContactSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('.contact-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    // Get form values
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const phone = form.querySelector('input[type="tel"]').value.trim();
    const message = form.querySelector('textarea').value.trim();
    
    // Validation
    if (!name || !email || !phone || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';
    submitBtn.disabled = true;
    
    // Simulate API call (2 seconds)
    setTimeout(() => {
        // Log the data (in real scenario, send to server)
        console.log('Contact submission:', { name, email, phone, message });
        
        // Show success message
        showSuccessMessage(`Thank you ${name}! We've received your message. Our team will contact you within 24 hours.`);
        
        // Reset form and button
        form.reset();
        btnText.style.display = 'flex';
        btnLoader.style.display = 'none';
        submitBtn.disabled = false;
    }, 2000);
}

// Close modals on background click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
});

// ============================================
// FAQ Section - Accordion Functionality
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Open first item by default
    if (faqItems.length > 0) {
        faqItems[0].classList.add('active');
    }
});
});

// Smooth Scroll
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

// Plan Button Click Handler
document.querySelectorAll('.plan-btn').forEach(button => {
    button.addEventListener('click', function() {
        const planName = this.getAttribute('data-plan');
        const modal = document.getElementById('planModal');
        const planText = document.getElementById('planModalText');
        planText.textContent = planName;
        modal.classList.add('show');
    });
});