document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initMobileMenu();
    initTypewriter();
    initParticles();
    renderEducation();
    renderSkills();
    renderProjects();
    renderInternships();
    renderCertificates();
    initProjectFilters();
    initCertificateCarousel();
    initContactForm();
    initScrollAnimations();
    initProjectModal();
});

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');

    const savedTheme = localStorage.getItem('theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    document.documentElement.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });
}

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    const updateActiveNav = () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', debounce(updateActiveNav, 100));

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-section');
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const yOffset = -20;
                const y = targetSection.getBoundingClientRect().top + window.pageYOffset + yOffset;

                window.scrollTo({ top: y, behavior: 'smooth' });

                if (window.innerWidth <= 1024) {
                    document.getElementById('sidebar').classList.remove('active');
                    document.getElementById('mobileMenuToggle').classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    });
}

function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebar = document.getElementById('sidebar');

    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        sidebar.classList.toggle('active');

        if (sidebar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    sidebar.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link') && window.innerWidth <= 1024) {
            sidebar.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    const phrases = portfolioData.typewriterPhrases;
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = 'rgba(14, 165, 164, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        particles.forEach((particleA, indexA) => {
            particles.slice(indexA + 1).forEach(particleB => {
                const dx = particleA.x - particleB.x;
                const dy = particleA.y - particleB.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.strokeStyle = `rgba(14, 165, 164, ${0.2 * (1 - distance / 100)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particleA.x, particleA.y);
                    ctx.lineTo(particleB.x, particleB.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', debounce(() => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }, 250));
}

function renderEducation() {
    const timeline = document.getElementById('educationTimeline');

    portfolioData.education.forEach((edu, index) => {
        const item = document.createElement('div');
        item.className = 'education-item';
        item.style.transitionDelay = `${index * 0.1}s`;

        item.innerHTML = `
            <div class="education-degree">${edu.degree}</div>
            <div class="education-institution">${edu.institution}</div>
            <div class="education-meta">
                <span class="education-year">${edu.year}</span>
                <span class="education-score">${edu.score}</span>
            </div>
        `;

        timeline.appendChild(item);
    });
}

function renderSkills() {
    const skillsGrid = document.getElementById('skillsGrid');

    portfolioData.skills.forEach((category, index) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skill-category';
        categoryDiv.style.transitionDelay = `${index * 0.1}s`;

        const itemsHTML = category.items.map(item => `
            <div class="skill-item">
                <div class="skill-header">
                    <span class="skill-name">${item.name}</span>
                    <span class="skill-percentage">${item.proficiency}%</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-progress" style="--progress-width: ${item.proficiency}%"></div>
                </div>
            </div>
        `).join('');

        categoryDiv.innerHTML = `
            <h3>${category.category}</h3>
            <div class="skill-items">${itemsHTML}</div>
        `;

        skillsGrid.appendChild(categoryDiv);
    });
}

function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');

    portfolioData.projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.dataset.category = project.category;
        card.style.transitionDelay = `${index * 0.1}s`;

        const tagsHTML = project.technologies.map(tech =>
            `<span class="project-tag">${tech}</span>`
        ).join('');

        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">${tagsHTML}</div>
            </div>
        `;

        card.addEventListener('click', () => openProjectModal(project));

        projectsGrid.appendChild(card);
    });
}

function renderInternships() {
    const internshipsGrid = document.getElementById('internshipsGrid');

    portfolioData.internships.forEach((internship, index) => {
        const card = document.createElement('div');
        card.className = 'internship-card';
        card.style.transitionDelay = `${index * 0.1}s`;

        const skillsHTML = internship.skills.map(skill =>
            `<span class="internship-skill">${skill}</span>`
        ).join('');

        card.innerHTML = `
            <div class="internship-title">${internship.title}</div>
            <div class="internship-organization">${internship.organization}</div>
            <div class="internship-duration">${internship.duration}</div>
            <p class="internship-description">${internship.description}</p>
            <div class="internship-skills">${skillsHTML}</div>
        `;

        internshipsGrid.appendChild(card);
    });
}

function renderCertificates() {
    const carousel = document.getElementById('certificatesCarousel');

    portfolioData.certificates.forEach(cert => {
        const card = document.createElement('div');
        card.className = 'certificate-card';

        card.innerHTML = `
            <div class="certificate-title">${cert.title}</div>
            <div class="certificate-issuer">${cert.issuer}</div>
            <p class="certificate-description">${cert.description}</p>
            <div class="certificate-year">${cert.year}</div>
        `;

        carousel.appendChild(card);
    });
}

function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;

            projectCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    setTimeout(() => card.classList.add('visible'), 10);
                } else {
                    card.classList.remove('visible');
                    setTimeout(() => card.classList.add('hidden'), 300);
                }
            });
        });
    });

    projectCards.forEach(card => {
        setTimeout(() => card.classList.add('visible'), 100);
    });
}

function initCertificateCarousel() {
    const carousel = document.getElementById('certificatesCarousel');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    const scrollAmount = 370;

    prevBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        showToast('Message sent successfully!', 'success');
        form.reset();

        console.log('Form data:', data);
    });
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');

                if (entry.target.classList.contains('skill-category')) {
                    const skillItems = entry.target.querySelectorAll('.skill-item');
                    skillItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('animate-bar');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.education-item, .skill-category, .internship-card').forEach(el => {
        observer.observe(el);
    });
}

function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('modalClose');

    closeBtn.addEventListener('click', closeProjectModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeProjectModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeProjectModal();
        }
    });
}

function openProjectModal(project) {
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTechnologies = document.getElementById('modalTechnologies');

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    const techHTML = project.technologies.map(tech =>
        `<span class="project-tag">${tech}</span>`
    ).join('');

    modalTechnologies.innerHTML = `<div class="project-tags" style="margin-top: 1rem;">${techHTML}</div>`;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    document.getElementById('modalClose').focus();
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition', '0.01ms');
}
