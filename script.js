// Initialize GSAP plugins FIRST
gsap.registerPlugin(ScrollTrigger);

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link:not(.register-btn)');
const registerNavLink = document.querySelector('.nav-link.register-btn'); // Navigation register link
const registerMainBtn = document.getElementById('registerBtn'); // Main register button
const heroTitle = document.getElementById('heroTitle');
const countdownElements = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
};
const contactForm = document.getElementById('contactForm');
const downloadBtn = document.getElementById('downloadRules');

// Countdown Timer
function startCountdown() {
    const target = new Date('October 31, 2025 00:00:00 GMT+0530'); // IST time
    
    function updateTimer() {
        const now = new Date();
        const diff = target - now;
        
        if (diff <= 0) {
            document.querySelector('.countdown-title').textContent = 'The Hunt Begins!';
            countdownElements.days.textContent = '00';
            countdownElements.hours.textContent = '00';
            countdownElements.minutes.textContent = '00';
            countdownElements.seconds.textContent = '00';
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        countdownElements.days.textContent = days.toString().padStart(2, '0');
        countdownElements.hours.textContent = hours.toString().padStart(2, '0');
        countdownElements.minutes.textContent = minutes.toString().padStart(2, '0');
        countdownElements.seconds.textContent = seconds.toString().padStart(2, '0');
        
        countdownElements.seconds.classList.add('tick');
        setTimeout(() => {
            countdownElements.seconds.classList.remove('tick');
        }, 300);
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    startCountdown();
    setupEventListeners();
    setupScrollEffects();
});

// GSAP Animations
function initializeAnimations() {
    // Hero section animations
    gsap.from('.hero-title', {
        duration: 2,
        y: 100,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.5
    });

    gsap.from('.hero-tagline', {
        duration: 1.5,
        y: 50,
        opacity: 0,
        ease: 'power2.out',
        delay: 1
    });

    gsap.from('.countdown-container', {
        duration: 1.5,
        scale: 0.8,
        opacity: 0,
        ease: 'back.out(1.7)',
        delay: 1.5
    });

    gsap.from('.hero-cta .cta-button', {
        duration: 1,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 2
    });

    // Section titles animation
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power2.out'
        });
    });

    // Event cards animation
    const eventCards = gsap.utils.toArray('.event-card');
    eventCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: '.event-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50 + (index * 20),
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power2.out'
        });
    });

    // About section animation
    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1.5,
        x: -100,
        opacity: 0,
        ease: 'power2.out'
    });

    gsap.from('.cipher-wheel', {
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1.5,
        scale: 0,
        rotation: 180,
        opacity: 0,
        ease: 'back.out(1.7)'
    });

    // Features animation
    gsap.from('.feature', {
        scrollTrigger: {
            trigger: '.about-features',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Contact form animation
    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1.5,
        x: 100,
        opacity: 0,
        ease: 'power2.out'
    });

    // Register section animation
    gsap.from('.register-stats .stat', {
        scrollTrigger: {
            trigger: '.register-stats',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out'
    });
}

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Handle navigation register link (external)
    if (registerNavLink) {
        registerNavLink.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            // Will open in new tab via HTML target="_blank"
        });
    }

    // Handle main register button
 // Handle main register button
if (registerMainBtn) {
    registerMainBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Animation effect
        gsap.to('.register-main-btn', {
            duration: 0.3,
            scale: 0.95,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut'
        });

        // Open in new tab after animation
        setTimeout(() => {
            window.open('https://www.namecheap.com/domains/registration/results/?domain=acm', '_blank');
        }, 600);
    });
}

    // Smooth scrolling for internal links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');

            gsap.to('.submit-btn', {
                duration: 0.3,
                scale: 0.95,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
            });

            setTimeout(() => {
                alert(`Thank you, ${name}! Your message has been received. We'll get back to you soon.`);
                contactForm.reset();
            }, 600);
        });
    }

    // Download rules button
if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        gsap.to('.download-btn', {
            duration: 0.3,
            scale: 0.95,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut'
        });

        setTimeout(() => {
            const link = document.createElement('a');
            link.href = 'Rulebook & Guidelines.pdf';    // path to your PDF file
            link.download = 'RulesBook.pdf'; // suggested download filename
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }, 600);
    });
}

    // Button hover effects
    document.querySelectorAll('button, .cta-button').forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button, {
                duration: 0.3,
                scale: 1.05,
                ease: 'power2.out'
            });
        });

        button.addEventListener('mouseleave', () => {
            gsap.to(button, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });
}

// Scroll Effects
function setupScrollEffects() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Parallax effect for insects
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const insects = document.querySelectorAll('.insect');
        
        insects.forEach((insect, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            insect.style.transform = `translateY(${yPos}px)`;
        });
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Interactive effects
document.addEventListener('mousemove', (e) => {
    if (heroTitle) {
        const rect = heroTitle.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(heroTitle, {
            duration: 0.5,
            x: x * 0.01,
            y: y * 0.01,
            ease: 'power2.out'
        });
    }
});

// Loading animation
window.addEventListener('load', () => {
    gsap.from('body', {
        duration: 1,
        opacity: 0,
        ease: 'power2.out'
    });
});

// Console easter egg
console.log(`
🦗 CICADA'25 - ACM Cryptic Challenge 🦗

Congratulations! You've found the first clue.
The journey of a thousand puzzles begins with a single step.

Look deeper into the code...
There might be more than meets the eye.

Good luck, cryptographer!
`);

// Konami code easter egg
const konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) konamiCode.shift();
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        gsap.to('.insects-container .insect', {
            duration: 2,
            scale: 2,
            rotation: 360,
            stagger: 0.1,
            ease: 'power2.inOut',
            yoyo: true,
            repeat: 1
        });
        
        setTimeout(() => {
            alert('🎉 Easter egg found! You have the mind of a true cryptographer!');
        }, 1000);
    }
});