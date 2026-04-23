/**
 * Script principale - Portfolio Francesco Garofalo
 * Aggiornato con caricamento dinamico progetti, modale contatti e modale privacy
 */

window.toggleMenu = function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menuContainer = document.querySelector('.menu-container');
    
    if (menuToggle && menuContainer) {
        menuToggle.classList.toggle('active');
        menuContainer.classList.toggle('active');
    }
};

document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const menuContainer = document.querySelector('.menu-container');
    
    // Chiudi menu cliccando fuori
    document.addEventListener('click', function(e) {
        if (menuContainer && menuToggle) {
            const isClickInsideMenu = menuContainer.contains(e.target);
            const isClickOnToggle = menuToggle.contains(e.target);
            
            if (!isClickInsideMenu && !isClickOnToggle && menuContainer.classList.contains('active')) {
                menuToggle.classList.remove('active');
                menuContainer.classList.remove('active');
            }
        }
    });

    // Typewriter animation
    const h1 = document.querySelector('.hero h1');
    const subtitle = document.querySelector('.hero-subtitle');
    
    if (h1 && subtitle) {
        const h1Text = h1.textContent;
        const subtitleText = subtitle.textContent;
        
        h1.textContent = '';
        subtitle.textContent = '';
        
        let h1Index = 0;
        let subtitleIndex = 0;
        
        function typeWriterH1() {
            if (h1Index < h1Text.length) {
                h1.textContent += h1Text.charAt(h1Index);
                h1Index++;
                setTimeout(typeWriterH1, 80);
            } else {
                setTimeout(typeWriterSubtitle, 500);
            }
        }
        
        function typeWriterSubtitle() {
            if (subtitleIndex < subtitleText.length) {
                subtitle.textContent += subtitleText.charAt(subtitleIndex);
                subtitleIndex++;
                setTimeout(typeWriterSubtitle, 60);
            }
        }
        
        typeWriterH1();
    }

    // Fade-in scroll animation
    const fadeElements = document.querySelectorAll('.fade-in');
    
    fadeElements.forEach(el => {
        el.classList.add('hidden');
    });
    
    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    };
    
    const observer = new IntersectionObserver(animateOnScroll, {
        threshold: 0.15
    });
    
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // ==============================================================
    // CARICAMENTO PROGETTI DA JSON
    // ==============================================================
    loadProjects();
    
    // ==============================================================
    // MODALE CONTATTI (WEB3FORMS)
    // ==============================================================
    initContactModal();
    
    // ==============================================================
    // MODALE PRIVACY & COOKIE (AGGIUNTA)
    // ==============================================================
    initPrivacyModal();
});

/**
 * Recupera i progetti dal file projects.json e li inserisce nella griglia
 */
async function loadProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    try {
        const response = await fetch('./projects.json');
        if (!response.ok) throw new Error('Errore nel caricamento dei progetti');
        
        const projects = await response.json();
        
        grid.innerHTML = '';
        
        projects.forEach(project => {
            const card = createProjectCard(project);
            grid.appendChild(card);
        });
        
    } catch (error) {
        console.error('Errore:', error);
        grid.innerHTML = `
            <div class="error-message" style="grid-column: 1/-1; text-align: center; color: red;">
                <p>⚠️ Impossibile caricare i progetti. Riprova più tardi.</p>
            </div>
        `;
    }
}

/**
 * Crea l'HTML di una singola card progetto
 */
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card fade-in hidden';
    
    const icon = project.icon || '📁';
    
    const techBadges = project.technologies.map(tech => 
        `<span class="tech-badge">${tech}</span>`
    ).join('');
    
    const githubLink = project.github || '#';
    
    let demoLink = '';
    if (project.hasDemo && project.demo) {
        demoLink = `
            <a href="${project.demo}" class="project-link link-demo" target="_blank" rel="noopener">
                <i class="fas fa-external-link-alt"></i> Demo Live
            </a>
        `;
    } else if (!project.hasDemo) {
        demoLink = `
            <span class="project-link link-demo" style="cursor: help; opacity: 0.7;" title="${project.demoNote || 'Progetto eseguibile in locale. Consulta il README su GitHub.'}">
                <i class="fas fa-code"></i> Solo Locale
                <span class="badge-demo">Info</span>
            </span>
        `;
    }
    
    card.innerHTML = `
        <div class="project-icon">${icon}</div>
        <h3 class="project-title">${project.name}</h3>
        <span class="project-category-badge">${project.category}</span>
        <p class="project-desc">${project.description}</p>
        <div class="project-tech">
            ${techBadges}
        </div>
        <div class="project-links">
            <a href="${githubLink}" class="project-link link-github" target="_blank" rel="noopener">
                <i class="fab fa-github"></i> Codice
            </a>
            ${demoLink}
        </div>
    `;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    
    observer.observe(card);
    
    return card;
}

/**
 * Inizializza la modale contatti e il form Web3Forms
 */
function initContactModal() {
    const modal = document.getElementById('contactModal');
    const openBtn = document.getElementById('openContactFormBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitFormBtn');
    const btnText = document.getElementById('btnText');
    const spinner = document.getElementById('loadingSpinner');
    const formMessage = document.getElementById('formMessage');

    if (!modal || !openBtn || !closeBtn || !form) return;

    openBtn.addEventListener('click', function() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        resetForm();
    });

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            resetForm();
        }
    });

    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            resetForm();
        }
    });

    function resetForm() {
        if (form) {
            form.reset();
            formMessage.innerHTML = '';
            formMessage.className = '';
        }
    }

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (btnText) btnText.style.display = 'none';
        if (spinner) spinner.style.display = 'inline-block';
        if (submitBtn) submitBtn.disabled = true;
        if (formMessage) formMessage.innerHTML = '';
        
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form)
            });
            
            const data = await response.json();
            
            if (data.success) {
                if (formMessage) {
                    formMessage.innerHTML = '<div class="success-message">✅ Messaggio inviato con successo! Ti risponderò al più presto.</div>';
                }
                form.reset();
                
                setTimeout(() => {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    resetForm();
                }, 3000);
            } else {
                throw new Error(data.message || 'Errore nell\'invio');
            }
        } catch (error) {
            if (formMessage) {
                formMessage.innerHTML = '<div class="error-message">❌ Ops! Qualcosa è andato storto. Riprova più tardi o contattami su LinkedIn.</div>';
            }
            console.error('Errore:', error);
        } finally {
            if (btnText) btnText.style.display = 'inline';
            if (spinner) spinner.style.display = 'none';
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}

/**
 * Inizializza la modale Privacy & Cookie (AGGIUNTA)
 */
function initPrivacyModal() {
    const privacyModal = document.getElementById('privacyModal');
    const showPrivacyLink = document.getElementById('showPrivacyLink');
    const closePrivacyModalBtn = document.getElementById('closePrivacyModalBtn');
    const closePrivacyBtn = document.getElementById('closePrivacyBtn');

    if (!privacyModal || !showPrivacyLink) return;

    function openPrivacyModal(e) {
        e.preventDefault();
        privacyModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closePrivacyModal() {
        privacyModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    showPrivacyLink.addEventListener('click', openPrivacyModal);

    if (closePrivacyModalBtn) {
        closePrivacyModalBtn.addEventListener('click', closePrivacyModal);
    }

    if (closePrivacyBtn) {
        closePrivacyBtn.addEventListener('click', closePrivacyModal);
    }

    window.addEventListener('click', function(e) {
        if (e.target === privacyModal) {
            closePrivacyModal();
        }
    });

    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && privacyModal.style.display === 'flex') {
            closePrivacyModal();
        }
    });
}