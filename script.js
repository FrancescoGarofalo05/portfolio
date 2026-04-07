/**
 * Script principale - Portfolio Francesco Garofalo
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
});