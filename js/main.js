/**
 * MAIN APPLICATION ENTRY POINT
 * Biruk Awol Portfolio - Neon Cyber Theme
 * Version: 1.0.0
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    'use strict';
    
    // Initialize all components
    initializeApp();
});

/**
 * Main initialization function
 */
function initializeApp() {
    console.log('%c🚀 Biruk Awol Portfolio - Initializing...', 'color: #00ffff; font-size: 16px; font-weight: bold;');
    
    // Initialize AOS (Animate on Scroll)
    initAOS();
    
    // Initialize components
    initThemeToggle();
    initLanguageToggle();
    initTerminal();
    initMatrixRain();
    initSkillTree();
    initCodeCarousel();
    initGitHubStats();
    initProjectFilters();
    initContactForm();
    initSmoothScroll();
    initNavbarActive();
    initBackToTop();
    initParticleNetwork();
    initBlogPosts();
    
    // Initialize mouse move effects for cards
    initCardGlow();
    
    console.log('%c✅ Portfolio initialized successfully!', 'color: #00ff00; font-size: 14px;');
}

/**
 * Initialize AOS animations
 */
function initAOS() {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: 'ease-in-out'
    });
}

/**
 * Theme toggle functionality
 */
function initThemeToggle() {
    const themeSwitcher = document.getElementById('theme-switcher');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'neon-dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    
    themeSwitcher.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'neon-dark' ? 'light' : 'neon-dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update icons
        updateThemeIcons(newTheme);
        
        // Trigger animation
        animateThemeSwitch();
    });
    
    function updateThemeIcons(theme) {
        const moonIcon = document.querySelector('.fa-moon');
        const sunIcon = document.querySelector('.fa-sun');
        
        if (theme === 'neon-dark') {
            moonIcon.style.display = 'inline-block';
            sunIcon.style.display = 'none';
        } else {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'inline-block';
        }
    }
    
    function animateThemeSwitch() {
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }
}

/**
 * Language toggle functionality
 */
function initLanguageToggle() {
    const langSwitcher = document.getElementById('lang-switcher');
    let currentLang = localStorage.getItem('language') || 'en';
    
    updateLanguage(currentLang);
    
    langSwitcher.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'am' : 'en';
        localStorage.setItem('language', currentLang);
        updateLanguage(currentLang);
    });
    
    function updateLanguage(lang) {
        const enSpan = langSwitcher.querySelector('span:first-child');
        const amSpan = langSwitcher.querySelector('span:last-child');
        
        if (lang === 'en') {
            enSpan.style.display = 'inline';
            amSpan.style.display = 'none';
            document.documentElement.lang = 'en';
            translateContent('en');
        } else {
            enSpan.style.display = 'none';
            amSpan.style.display = 'inline';
            document.documentElement.lang = 'am';
            translateContent('am');
        }
    }
    
    function translateContent(lang) {
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });
    }
}

/**
 * Terminal component initialization
 */
function initTerminal() {
    const terminal = new Terminal();
    terminal.init();
}

/**
 * Matrix rain effect initialization
 */
function initMatrixRain() {
    const canvas = document.getElementById('matrix-canvas');
    if (canvas) {
        const matrix = new MatrixRain(canvas);
        matrix.start();
    }
}

/**
 * Skill tree visualization initialization
 */
function initSkillTree() {
    const canvas = document.getElementById('skillTreeCanvas');
    if (canvas) {
        const skillTree = new SkillTree(canvas);
        skillTree.init();
    }
}

/**
 * Code carousel initialization
 */
function initCodeCarousel() {
    const carousel = document.getElementById('codeCarousel');
    if (carousel) {
        const codeCarousel = new CodeCarousel();
        codeCarousel.init();
    }
}

/**
 * GitHub stats initialization
 */
function initGitHubStats() {
    const githubStats = new GitHubStats({
        username: 'birukawol',
        container: '.github-container'
    });
    githubStats.fetchStats();
    githubStats.fetchActivity();
}

/**
 * Project filters initialization
 */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter projects
            const filterValue = button.getAttribute('data-filter');
            
            projectItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
            
            // Reinitialize AOS
            AOS.refresh();
        });
    });
}

/**
 * Contact form handling
 */
/**
 * Contact form handling with EmailJS
 */
/**
 * Contact form handling with EmailJS
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const statusDiv = document.getElementById('form-status');
    
    // Initialize EmailJS with your Public Key
    emailjs.init("fCb9O-nvqmsYb92DK"); // ← REPLACE with your actual Public Key
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'SENDING...';
        submitBtn.disabled = true;
        statusDiv.textContent = '';
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        try {
            // Send email via EmailJS
            const response = await emailjs.send(
                "service_hn6po6g",    // ← REPLACE with your Service ID
                "template_ri7wzgl",   // ← REPLACE with your Template ID
                formData
            );
            
            console.log('EmailJS success:', response);
            
            // Show success message
            statusDiv.textContent = '✅ Message sent successfully!';
            statusDiv.style.color = 'var(--success-color)';
            form.reset(); // Clear the form
            
        } catch (error) {
            console.error('EmailJS error:', error);
            
            // Show error message
            statusDiv.textContent = '❌ Failed to send message. Please try again.';
            statusDiv.style.color = 'var(--error-color)';
            
        } finally {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Clear status after 5 seconds
            setTimeout(() => {
                statusDiv.textContent = '';
            }, 5000);
        }
    });
}

/**
 * Update active nav link based on scroll
 */
function initNavbarActive() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Back to top button functionality
 */
function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
    
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Particle network background
 */
function initParticleNetwork() {
    particlesJS('particle-network', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#00ffff'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.5,
                random: false,
                anim: {
                    enable: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#00ffff',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false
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

/**
 * Card glow effect on mouse move
 */
function initCardGlow() {
    const cards = document.querySelectorAll('.cyber-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });
}

/**
 * Load blog posts from markdown files
 */
/**
 * Load blog posts in the home page
 */
/**
 * Load blog posts in the home page
 */

function initBlogPosts() {
    console.log('Initializing blog posts...'); // This will help us debug
    
    const blogContainer = document.getElementById('blog-posts');
    
    if (!blogContainer) {
        console.error('Blog container not found! Check if element with id "blog-posts" exists');
        return;
    }
    
    console.log('Blog container found, adding content...');
    
    // Define your blog posts (showing 3 most recent)
    const blogPosts = [
        {
            title: 'My Journey Into System Programming',
            date: 'January 15, 2024',
            category: 'System Programming',
            excerpt: 'Exploring the depths of C++, memory management, and how systems really work...',
            link: 'blog/posts/system-programming-journey.html',
            image: 'assets/images/blog/system-programming.jpg'
        },
        {
            title: 'Why Every CS Student Should Learn C',
            date: 'January 10, 2024',
            category: 'Education',
            excerpt: 'Understanding the foundation of modern computing through the lens of C programming...',
            link: 'blog/posts/why-c-matters.html',
            image: 'assets/images/blog/c-programming.jpg'
        },
        {
            title: 'Frontend vs System Programming',
            date: 'January 5, 2024',
            category: 'Career',
            excerpt: 'Bridging the gap between high-level web development and low-level systems...',
            link: 'blog/posts/frontend-vs-systems.html',
            image: 'assets/images/blog/career-path.jpg'
        }
    ];
    
    // Generate HTML for each post
    let html = '';
    
    for (let i = 0; i < blogPosts.length; i++) {
        const post = blogPosts[i];
        html += `
            <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="${i * 100}">
                <div class="blog-card">
                    <div class="blog-image">
                        <img src="${post.image}" alt="${post.title}" 
                             onerror="this.src='https://via.placeholder.com/350x200?text=Blog+Post'">
                        <div class="blog-category">${post.category}</div>
                    </div>
                    <div class="blog-content">
                        <div class="blog-meta">
                            <span class="blog-date"><i class="fas fa-calendar-alt"></i> ${post.date}</span>
                        </div>
                        <h3 class="blog-title">${post.title}</h3>
                        <p class="blog-excerpt">${post.excerpt}</p>
                        <a href="${post.link}" class="blog-link">
                            Read More <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Add a "View All Posts" button at the bottom
    html += `
        <div class="col-12 text-center mt-4">
            <a href="blog/index.html" class="cyber-button">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                VIEW ALL POSTS <i class="fas fa-arrow-right ms-2"></i>
            </a>
        </div>
    `;
    
    // Wrap in a row container
    blogContainer.innerHTML = `<div class="row">${html}</div>`;
    
    console.log('Blog posts added successfully!');
}

/**
 * Handle window resize events
 */
window.addEventListener('resize', debounce(() => {
    // Refresh AOS
    AOS.refresh();
    
    // Refresh particle network
    if (window.pJSDom && window.pJSDom[0]) {
        window.pJSDom[0].pJS.fn.vendors.destroypJS();
        initParticleNetwork();
    }
}, 250));

/**
 * Handle page visibility change
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations
        document.body.style.animationPlayState = 'running';
    }
});