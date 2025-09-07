// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles.js
    initParticles();
    
    // Initialize theme and language
    initThemeAndLanguage();
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navLinks = document.querySelector('.nav-links');
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    document.querySelector('.hamburger').classList.remove('active');
                }
            }
        });
    });

    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple form validation
            if (!name || !email || !subject || !message) {
                const lang = document.documentElement.lang;
                const errorMsg = lang === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill in all required fields';
                showAlert(errorMsg, 'error');
                return;
            }
            
            // Email validation
            if (!validateEmail(email)) {
                const lang = document.documentElement.lang;
                const errorMsg = lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address';
                showAlert(errorMsg, 'error');
                return;
            }
            
            // In a real application, you would send this data to a server
            // For now, we'll just show a success message
            const lang = document.documentElement.lang;
            const successMsg = lang === 'ar' ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.' : 'Your message has been sent successfully! We will contact you soon.';
            showAlert(successMsg, 'success');
            contactForm.reset();
        });
    }

    // Initialize animations
initAnimations();

// Initialize typing animation for job titles
initTypingAnimation();

    // Add fixed navigation on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const scrollPosition = window.scrollY;
        const logo = document.querySelector('.logo a');
        
        if (scrollPosition > 100) {
            navbar.classList.add('scrolled');
            
            // Add profile icon to navbar when scrolled
            if (!document.querySelector('.navbar-profile-icon')) {
                const profileIcon = document.createElement('div');
                profileIcon.className = 'navbar-profile-icon';
                profileIcon.innerHTML = '<img src="profile.jpg.png" alt="Profile Icon">';
                logo.prepend(profileIcon);
                
                // Add animation class with a slight delay for smoother transition
                setTimeout(() => {
                    profileIcon.classList.add('visible');
                }, 50);
                
                // Add click event to scroll to top when profile icon is clicked
                profileIcon.addEventListener('click', function(e) {
                    e.stopPropagation(); // Prevent the logo link click event
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                });
            }
        } else {
            navbar.classList.remove('scrolled');
            
            // Remove profile icon when scrolled back to top
            const profileIcon = document.querySelector('.navbar-profile-icon');
            if (profileIcon) {
                profileIcon.classList.remove('visible');
                setTimeout(() => {
                    profileIcon.remove();
                }, 300);
            }
        }
        
        // Show/hide back to top button
        const backToTop = document.getElementById('back-to-top');
        if (backToTop) {
            if (scrollPosition > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
        
        // Highlight active section in navigation
        highlightActiveSection();
    });

    // Add mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            const navLinks = document.querySelector('.nav-links');
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            toggleTheme();
        });
    }
    
    // Language toggle functionality
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', function() {
            toggleLanguage();
        });
    }
    
    // Back to top button functionality
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Copy functionality for contact information
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const textToCopy = this.getAttribute('data-copy');
            navigator.clipboard.writeText(textToCopy).then(() => {
                const lang = document.documentElement.lang;
                const successMsg = lang === 'ar' ? 'تم النسخ!' : 'Copied!';
                showAlert(successMsg, 'success');
            });
        });
    });
});

// Helper function to validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Helper function to show alerts
function showAlert(message, type) {
    // Create alert element
    const alertElement = document.createElement('div');
    alertElement.className = `alert alert-${type}`;
    alertElement.textContent = message;
    
    // Add to DOM
    document.body.appendChild(alertElement);
    
    // Show with animation
    setTimeout(() => alertElement.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        alertElement.classList.remove('show');
        setTimeout(() => alertElement.remove(), 300);
    }, 3000);
}

// Initialize particles.js
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ['#4da6ff', '#64ffda', '#ff7e5f']
                },
                shape: {
                    type: ['circle', 'triangle', 'polygon'],
                    stroke: {
                        width: 0,
                        color: '#000000'
                    },
                    polygon: {
                        nb_sides: 5
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#4da6ff',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: true,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Initialize typing animation for job titles
function initTypingAnimation() {
    const tagline = document.querySelector('.tagline');
    if (tagline) {
        // Store the original text
        const originalText = tagline.textContent;
        // Clear the text
        tagline.textContent = '';
        
        // Create a span for the typing animation
        const typingSpan = document.createElement('span');
        typingSpan.className = 'typing-text';
        tagline.appendChild(typingSpan);
        
        // Job titles to cycle through
        const jobTitles = [
            'Machine Learning Engineer',
            'Data Engineer',
            'AI Enthusiast',
            'Python Developer',
            'Data Scientist'
        ];
        
        let currentTitleIndex = 0;
        let currentCharIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        
        function typeText() {
            const currentTitle = jobTitles[currentTitleIndex];
            
            if (isDeleting) {
                // Deleting text
                typingSpan.textContent = currentTitle.substring(0, currentCharIndex - 1);
                currentCharIndex--;
                typingSpeed = 50; // Faster when deleting
            } else {
                // Typing text
                typingSpan.textContent = currentTitle.substring(0, currentCharIndex + 1);
                currentCharIndex++;
                typingSpeed = 150; // Slower when typing
            }
            
            // If finished typing the current title
            if (!isDeleting && currentCharIndex === currentTitle.length) {
                isDeleting = true;
                typingSpeed = 1500; // Pause before deleting
            } 
            // If finished deleting the current title
            else if (isDeleting && currentCharIndex === 0) {
                isDeleting = false;
                currentTitleIndex = (currentTitleIndex + 1) % jobTitles.length;
                typingSpeed = 500; // Pause before typing next title
            }
            
            setTimeout(typeText, typingSpeed);
        }
        
        // Start the typing animation
        setTimeout(typeText, 1000);
    }
}

// Initialize animations with Intersection Observer
function initAnimations() {
    // Fade-in animations
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add delay based on index for cascade effect
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100); // 100ms delay between each element
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    fadeElements.forEach(el => fadeObserver.observe(el));
    
    // Skill bars animation
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 }); // Changed threshold for earlier animation
    
    skillBars.forEach(el => skillObserver.observe(el));
    
    // Project cards hover effect
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hovered'); // Changed class name to 'hovered'
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hovered'); // Changed class name to 'hovered'
        });
    });
    
    // Initialize institution items
    initInstitutionItems();
}

// Initialize institution items with interactive effects
function initInstitutionItems() {
    const institutionItems = document.querySelectorAll('.institution-item');
    
    institutionItems.forEach((item, index) => {
        // Add staggered animation delay
        item.style.animationDelay = `${index * 0.2}s`;
        
        // Add mouse movement parallax effect
        item.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top; // y position within the element
            
            const xPercent = x / rect.width - 0.5;
            const yPercent = y / rect.height - 0.5;
            
            const logo = this.querySelector('.institution-logo');
            const badge = this.querySelector('.institution-badge');
            
            if (logo) {
                logo.style.transform = `translate(${xPercent * 10}px, ${yPercent * 10}px)`;
            }
            
            if (badge) {
                badge.style.transform = `translateY(-3px) translate(${xPercent * -5}px, ${yPercent * -5}px)`;
            }
        });
        
        // Reset transforms on mouse leave
        item.addEventListener('mouseleave', function() {
            const logo = this.querySelector('.institution-logo');
            const badge = this.querySelector('.institution-badge');
            
            if (logo) {
                logo.style.transform = '';
            }
            
            if (badge) {
                badge.style.transform = '';
            }
        });
    });
}

// Initialize theme and language based on localStorage or defaults
function initThemeAndLanguage() {
    // Set theme based on localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.classList.toggle('light-theme', savedTheme === 'light');
    
    // Update theme toggle button icon
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = savedTheme === 'light' ? 
            '<i class="fas fa-moon"></i>' : 
            '<i class="fas fa-sun"></i>';
    }
    
    // Set language based on localStorage or default to English
    const savedLang = localStorage.getItem('lang') || 'en';
    document.documentElement.lang = savedLang;
    
    // Update language toggle button text
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.textContent = savedLang === 'en' ? 'العربية' : 'English';
    }
}

// Toggle between light and dark themes
function toggleTheme() {
    const isLightTheme = document.body.classList.toggle('light-theme');
    localStorage.setItem('theme', isLightTheme ? 'light' : 'dark');
    
    // Update theme toggle button icon
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = isLightTheme ? 
            '<i class="fas fa-moon"></i>' : 
            '<i class="fas fa-sun"></i>';
    }
}

// Toggle between English and Arabic languages
function toggleLanguage() {
    const currentLang = document.documentElement.lang;
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    
    document.documentElement.lang = newLang;
    localStorage.setItem('lang', newLang);
    
    // Update language toggle button text
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.textContent = newLang === 'en' ? 'العربية' : 'English';
    }
}

// Highlight active section in navigation
function highlightActiveSection() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = sectionId;
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Add styles for alerts
const styleElement = document.createElement('style');
styleElement.textContent = `
    /* Alert styles */
    .alert {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: var(--border-radius);
        color: white;
        font-weight: 600;
        z-index: 1001;
        opacity: 0;
        transform: translateY(-20px);
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
    
    .alert.show {
        opacity: 1;
        transform: translateY(0);
    }
    
    .alert-success {
        background-color: var(--secondary-color);
    }
    
    .alert-error {
        background-color: var(--accent-color);
    }
    
    /* Hamburger menu animation */
    .hamburger.active span:nth-child(1) {
        transform: translateY(7px) rotate(45deg);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: translateY(-7px) rotate(-45deg);
    }
`;

document.head.appendChild(styleElement);

// Initialize image viewer for testimonials
createImageViewer();

// Image viewer functionality
function createImageViewer() {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal-content">
            <span class="image-modal-close">&times;</span>
            <img class="image-modal-img" src="" alt="Testimonial Image">
            <div class="image-modal-caption"></div>
        </div>
    `;
    document.body.appendChild(modal);

    // Add event listeners to testimonial images
    document.querySelectorAll('.testimonial-image img').forEach(img => {
        img.addEventListener('click', function() {
            const modalImg = modal.querySelector('.image-modal-img');
            const modalCaption = modal.querySelector('.image-modal-caption');
            const testimonialName = this.closest('.testimonial-item').querySelector('.testimonial-name').textContent;
            
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            modalCaption.textContent = testimonialName;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal functionality
    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.classList.contains('image-modal-close')) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}