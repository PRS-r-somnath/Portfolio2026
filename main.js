// Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

if (themeToggle) {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
}

// Set active nav link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});

// Scroll Progress Bar
const scrollProgress = document.getElementById('scroll-progress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = progress + '%';
    });
}

// Particles Background
const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Project Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const projectsContainer = document.getElementById('projects-container');
const searchInput = document.getElementById('project-search');
let currentFilter = 'all';
let visibleProjects = 6;
let searchTerm = '';

function renderProjects(filter = 'all', search = '') {
    let filteredProjects = projectsData;
    
    // Apply category filter
    if (filter !== 'all') {
        filteredProjects = filteredProjects.filter(project => project.category === filter);
    }
    
    // Apply search filter
    if (search) {
        const searchLower = search.toLowerCase();
        filteredProjects = filteredProjects.filter(project =>
            project.name.toLowerCase().includes(searchLower) ||
            project.description.toLowerCase().includes(searchLower) ||
            project.technologies.some(tech => tech.toLowerCase().includes(searchLower)) ||
            project.category.toLowerCase().includes(searchLower)
        );
    }

    projectsContainer.innerHTML = '';

    if (filteredProjects.length === 0) {
        projectsContainer.innerHTML = '<p class="no-results">No projects found matching your search.</p>';
        document.getElementById('load-more').style.display = 'none';
        return;
    }

    // Show only first 6 projects initially
    const projectsToShow = filteredProjects.slice(0, visibleProjects);
    projectsToShow.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'js-project-card fade-in-up';
        projectCard.style.animationDelay = `${index * 0.05}s`;
        
        projectCard.innerHTML = `
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            <div class="js-project-tech">
                ${project.technologies.map(tech => `<span class="js-tech-tag">${tech}</span>`).join('')}
            </div>
        `;
        
        projectCard.addEventListener('click', () => {
            window.open(project.path, '_blank');
        });
        projectsContainer.appendChild(projectCard);
    });

    // Update load more button visibility - only show if more than 6 projects exist
    const loadMoreBtn = document.getElementById('load-more');
    if (filteredProjects.length <= 6) {
        loadMoreBtn.style.display = 'none';
    } else if (visibleProjects >= filteredProjects.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-block';
    }
}

// Search functionality
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        visibleProjects = 6;
        renderProjects(currentFilter, searchTerm);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        visibleProjects = 6;
        renderProjects(currentFilter, searchTerm);
    });
});

// Load More Projects
document.getElementById('load-more').addEventListener('click', () => {
    visibleProjects += 6;
    renderProjects(currentFilter, searchTerm);
});

// Project Modal
const modal = document.getElementById('project-modal');
const closeModal = document.querySelector('.close-modal');

function openProjectModal(project) {
    // Open project directly in new tab as live demo
    window.open(project.path, '_blank');
}

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Contact Form
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Create mailto link
    const mailtoLink = `mailto:sumitgorai2016@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    
    window.location.href = mailtoLink;
    
    // Show success message
    alert('Thank you for your message! Your email client will open to send it.');
    contactForm.reset();
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.section-header, .project-card, .skill-category, .timeline-item, .contact-item').forEach(el => {
    observer.observe(el);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProjects('all');
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== POPUP / MODAL SYSTEM =====
function openPopup(popup) {
    if (typeof popup === 'string') popup = document.getElementById(popup);
    if (!popup) return;
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePopup(popup) {
    if (typeof popup === 'string') popup = document.getElementById(popup);
    if (!popup) return;
    popup.classList.remove('active');
    document.body.style.overflow = '';
}

function closeAllPopups() {
    document.querySelectorAll('.popup-overlay.active').forEach(p => closePopup(p));
}

// Close on overlay click or close button
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('popup-overlay')) closePopup(e.target);
    if (e.target.closest('.popup-close')) closePopup(e.target.closest('.popup-overlay'));
});

// Close on ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllPopups();
});

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast' + (type === 'error' ? ' toast-error' : '');
    toast.innerHTML = `<i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i> ${message}`;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 3200);
}

// ===== IMAGE LIGHTBOX (generic, all pages) =====
function openImageLightbox(src, alt = '') {
    let overlay = document.getElementById('global-lightbox');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'popup-overlay';
        overlay.id = 'global-lightbox';
        overlay.innerHTML = `
            <div class="popup-modal popup-lightbox">
                <button class="popup-close"><i class="fas fa-times"></i></button>
                <img src="" alt="">
            </div>`;
        document.body.appendChild(overlay);
    }
    overlay.querySelector('img').src = src;
    overlay.querySelector('img').alt = alt || '';
    openPopup(overlay);
}

document.addEventListener('click', (e) => {
    const img = e.target.closest('.certificate-img, .profile-img, .project-img, .about-img');
    if (img && img.src) {
        e.preventDefault();
        openImageLightbox(img.src, img.alt);
    }
});

// ===== CONTACT FORM POPUP =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Thanks! Your message has been sent. I'll get back to you soon.");
        contactForm.reset();
    });
}

// ===== THEME TOAST =====
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        setTimeout(() => {
            const isDark = document.body.classList.contains('dark-mode');
            showToast(isDark ? '🌙 Dark mode enabled' : '☀️ Light mode enabled');
        }, 50);
    });
}

// ===== AUTO FILTER EFFECTS =====
document.querySelectorAll('.project-image, .certificate-img, .profile-img, .stat-item, .education-icon, .contact-icon').forEach(el => {
    el.classList.add('fx-hover', 'fx-desaturate');
});

// ===== WELCOME POPUP (once per session) =====
if (!sessionStorage.getItem('portfolio-welcomed')) {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            const overlay = document.createElement('div');
            overlay.className = 'popup-overlay active';
            overlay.id = 'welcome-popup';
            overlay.innerHTML = `
                <div class="popup-modal">
                    <button class="popup-close"><i class="fas fa-times"></i></button>
                    <div class="popup-icon"><i class="fas fa-laptop-code"></i></div>
                    <h3 class="popup-title">Welcome to My Portfolio</h3>
                    <div class="popup-body">
                        <p>Hi! I'm <strong>Somnath Gorai</strong> — Software Engineer specializing in QA Automation, Java, Selenium, and Frontend Development.</p>
                        <p style="margin-top:.6rem">Currently working at <strong>DXC Technology</strong> across CASA HATS, PBS & Base Data Creation projects.</p>
                    </div>
                    <div class="popup-actions">
                        <a href="projects.html" class="btn btn-primary" style="padding:.7rem 1.4rem;font-size:.85rem">View Projects</a>
                        <a href="contact.html" class="btn btn-secondary" style="padding:.7rem 1.4rem;font-size:.85rem">Contact Me</a>
                    </div>
                </div>`;
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';
            sessionStorage.setItem('portfolio-welcomed', '1');
        }, 800);
    });
}

// ===== ACCESSIBILITY TOOLS =====
const accessibilityToggle = document.getElementById('accessibility-toggle');
const accessibilityPanel = document.getElementById('accessibility-panel');
let currentFontSize = 100;
let highContrastMode = false;

if (accessibilityToggle) {
    accessibilityToggle.addEventListener('click', () => {
        accessibilityPanel.classList.toggle('active');
    });
}

function adjustFontSize(delta) {
    currentFontSize = Math.max(80, Math.min(140, currentFontSize + delta * 10));
    document.documentElement.style.fontSize = currentFontSize + '%';
}

function toggleHighContrast() {
    highContrastMode = !highContrastMode;
    document.body.classList.toggle('high-contrast', highContrastMode);
}

// Close accessibility panel when clicking outside
document.addEventListener('click', (e) => {
    if (accessibilityPanel && !e.target.closest('.accessibility-tools')) {
        accessibilityPanel.classList.remove('active');
    }
});

// ===== STATS ANIMATION =====
function animateStats() {
    const statValues = document.querySelectorAll('.stat-value[data-target]');
    statValues.forEach(stat => {
        const target = parseInt(stat.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                stat.textContent = target + '+';
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// Trigger stats animation when section is visible
document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.stats-dashboard-section');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
        
        // Fallback: trigger if already in view
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            setTimeout(animateStats, 500);
        }
    }
});

// ===== NEWSLETTER FORM =====
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Thanks for subscribing! You'll receive updates soon.");
        newsletterForm.reset();
    });
}

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById('search-input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 2) return;
        
        // Simple search across headings and paragraphs
        const headings = document.querySelectorAll('h1, h2, h3, h4, p');
        headings.forEach(el => {
            if (el.textContent.toLowerCase().includes(query)) {
                el.style.backgroundColor = 'rgba(46, 204, 113, 0.2)';
                setTimeout(() => el.style.backgroundColor = '', 2000);
            }
        });
    });
}
