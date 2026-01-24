 // Create animated particles
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = Math.random() * 5 + 's';
    particlesContainer.appendChild(p);
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');
function checkReveal() {
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 100) {
            element.classList.add('active');
        }
    });
}
window.addEventListener('scroll', checkReveal);
checkReveal();

// Animate skill bars when visible
const skillCards = document.querySelectorAll('.skill-card');
const animatedSkills = new Set();
function animateSkills() {
    skillCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100 && !animatedSkills.has(card)) {
            const progress = card.querySelector('.skill-progress');
            progress.style.width = progress.getAttribute('data-progress') + '%';
            animatedSkills.add(card);
        }
    });
}
window.addEventListener('scroll', animateSkills);
animateSkills();

// Typing effect
const typingText = document.querySelector('.typing-text');
if (typingText) {
    const text = typingText.textContent;
    typingText.textContent = '';
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            typingText.textContent += text.charAt(i++);
            setTimeout(typeWriter, 100);
        }
    }
    setTimeout(typeWriter, 500);
}

// Back to top button
const backToTopButton = document.getElementById('backToTop');
if (backToTopButton) {
    window.addEventListener('scroll', () => {
        backToTopButton.classList.toggle('show', window.pageYOffset > 300);
    });
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Active navigation on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
function highlightNavigation() {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navItems.forEach(item => item.classList.remove('active'));
            document.querySelector(`.nav-links a[href="#${section.id}"]`)?.classList.add('active');
        }
    });
}
window.addEventListener('scroll', highlightNavigation);

// Initialize EmailJS
emailjs.init('gxCEqUTHPTk_mT8Xx');

// Form handler
function handleSubmit() {
    const nameInput = document.querySelector('.contact-form input[placeholder="Your Name"]');
    const emailInput = document.querySelector('.contact-form input[type="email"]');
    const subjectInput = document.querySelector('.contact-form input[placeholder="Subject"]');
    const messageInput = document.querySelector('.contact-form textarea');
    
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const subjectValue = subjectInput.value.trim();
    const messageValue = messageInput.value.trim();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameValue) {
        alert('Please enter your name!');
        nameInput.focus();
        return;
    }

    if (!emailValue) {
        alert('Please enter your email address!');
        emailInput.focus();
        return;
    }

    if (!emailRegex.test(emailValue)) {
        alert('Please enter a valid email address!');
        emailInput.focus();
        return;
    }

    if (!subjectValue) {
        alert('Please enter a subject!');
        subjectInput.focus();
        return;
    }

    if (!messageValue) {
        alert('Please enter your message!');
        messageInput.focus();
        return;
    }

    emailjs.send('service_portfolio', 'template_portfolio', {
        from_name: nameValue,
        from_email: emailValue,
        subject: subjectValue,
        message: messageValue,
        to_email: 'markrusselsantiago7306@email.com'
    }).then(() => {
        alert('Thank you for your message! I will get back to you soon.');
        document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => input.value = '');
    }).catch(() => {
        alert('Failed to send message. Please try again.');
    });
}

window.addEventListener('load', () => document.body.classList.add('loaded'));