// ===== FAQ ACCORDION =====
function toggleFaq(element) {
    const answer = element.nextElementSibling;
    const arrow = element.querySelector('.faq-arrow');
    
    // Fecha todas as outras FAQs
    document.querySelectorAll('.faq-answer').forEach(item => {
        if (item !== answer) {
            item.classList.remove('active');
        }
    });
    
    document.querySelectorAll('.faq-arrow').forEach(item => {
        if (item !== arrow) {
            item.classList.remove('active');
        }
    });
    
    // Abre/fecha a FAQ clicada
    answer.classList.toggle('active');
    arrow.classList.toggle('active');
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== LAZY LOADING DE IMAGENS =====
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// ===== OTIMIZAÇÃO DE IMAGENS =====
function optimizeImages() {
    const images = document.querySelectorAll('img:not([data-optimized])');
    
    images.forEach(img => {
        // Adiciona evento de erro para fallback
        img.addEventListener('error', function() {
            console.warn('Erro ao carregar imagem:', this.src);
            // Você pode adicionar uma imagem de fallback aqui
            // this.src = 'caminho/para/imagem-fallback.jpg';
        });
        
        // Marca como otimizada
        img.setAttribute('data-optimized', 'true');
    });
}

// Executa otimização quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', optimizeImages);
} else {
    optimizeImages();
}

// ===== ANIMAÇÃO DE ENTRADA =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            fadeInObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Aplica animação aos elementos quando o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.problem-card, .benefit-card, .bonus-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeInObserver.observe(el);
    });
});

// ===== PREVENÇÃO DE LAYOUT SHIFT =====
function preventLayoutShift() {
    const images = document.querySelectorAll('img:not([width]):not([height])');
    
    images.forEach(img => {
        if (img.naturalWidth && img.naturalHeight) {
            const aspectRatio = (img.naturalHeight / img.naturalWidth) * 100;
            img.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
        }
        
        img.addEventListener('load', function() {
            if (!this.hasAttribute('width') && !this.hasAttribute('height')) {
                const aspectRatio = (this.naturalHeight / this.naturalWidth) * 100;
                this.style.aspectRatio = `${this.naturalWidth} / ${this.naturalHeight}`;
            }
        });
    });
}

// Executa ao carregar
document.addEventListener('DOMContentLoaded', preventLayoutShift);