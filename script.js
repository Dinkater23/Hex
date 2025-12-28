document.addEventListener('DOMContentLoaded', () => {

    /* 1. Navbar Scroll Effect */
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* 2. Mobile Menu Toggle */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');

        // Burger Animation Logic (Simple rotation or cross)
        // Can be expanded if CSS hamburger animation is added
    });

    // Close menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
        });
    });

    /* 3. Reveal on Scroll Animation using Intersection Observer */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal, .fade-in-up');
    revealElements.forEach(el => observer.observe(el));

    // Trigger Hero animations immediately on load
    setTimeout(() => {
        document.querySelector('.hero-content h1').classList.add('active');
        document.querySelector('.hero-content p').classList.add('active');
        document.querySelector('.hero-content .btn').classList.add('active');
    }, 100);
});
