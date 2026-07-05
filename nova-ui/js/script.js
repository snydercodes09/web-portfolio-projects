document.addEventListener('DOMContentLoaded', () => {
    // Update year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Simple visual toggle for hamburger
        if (navLinks.classList.contains('active')) {
            hamburger.style.backgroundColor = 'transparent';
        } else {
            hamburger.style.backgroundColor = 'var(--text-dark)';
        }
    });

    // Close mobile nav when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
                hamburger.style.backgroundColor = 'var(--text-dark)';
            }
        });
    });

    // Form Validation and Submission Handling
    const contactForm = document.getElementById('contact-form');
    const feedbackElement = document.getElementById('form-feedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic frontend validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        feedbackElement.className = 'feedback';
        
        if (name === '' || email === '' || message === '') {
            feedbackElement.textContent = 'Please fill out all fields.';
            feedbackElement.classList.add('error');
            return;
        }

        // Email format validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            feedbackElement.textContent = 'Please enter a valid email address.';
            feedbackElement.classList.add('error');
            return;
        }

        // Simulate successful submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        setTimeout(() => {
            feedbackElement.textContent = 'Message sent successfully! We will get back to you soon.';
            feedbackElement.classList.add('success');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            
            // Clear feedback after 5 seconds
            setTimeout(() => {
                feedbackElement.textContent = '';
                feedbackElement.className = 'feedback';
            }, 5000);
        }, 1500);
    });
});
