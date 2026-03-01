/* ============================================
   HERO SECTION DYNAMIC ANIMATIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimations();
});

function initHeroAnimations() {
    const shoeContainer = document.getElementById('shoe-container');
    
    if (!shoeContainer) return;
    
    // Function to get active shoe image
    const getActiveShoe = () => {
        return document.querySelector('.hero-product-slide.active .hero-product-image');
    };
    
    // 3D Parallax effect on mouse move
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let currentRotateY = 0;
    let currentRotateX = 0;
    
    // Only enable mouse parallax on desktop
    const isMobile = window.innerWidth <= 768;
    
    if (!isMobile) {
        document.addEventListener('mousemove', (e) => {
            const rect = shoeContainer.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            mouseX = (e.clientX - centerX) / (rect.width / 2) * 15;
            mouseY = (e.clientY - centerY) / (rect.height / 2) * 15;
            
            // Calculate 3D rotation based on mouse position
            const rotateY = (e.clientX - centerX) / (rect.width / 2) * 15;
            const rotateX = -(e.clientY - centerY) / (rect.height / 2) * 10;
            
            currentRotateY += (rotateY - currentRotateY) * 0.1;
            currentRotateX += (rotateX - currentRotateX) * 0.1;
        });
    }
    
    // Smooth 3D parallax animation (desktop only)
    function animate3DParallax() {
        if (!isMobile) {
            currentX += (mouseX - currentX) * 0.1;
            currentY += (mouseY - currentY) * 0.1;
            
            const activeImage = getActiveShoe();
            if (activeImage) {
                activeImage.style.transform = `
                    rotate(-6deg) 
                    rotateY(${currentRotateY}deg) 
                    rotateX(${currentRotateX}deg) 
                    translate(${currentX}px, ${currentY}px) 
                    translateZ(${Math.abs(currentX) * 0.5 + Math.abs(currentY) * 0.5}px)
                `;
            }
        }
        
        requestAnimationFrame(animate3DParallax);
    }
    
    animate3DParallax();
    
    // Scroll-based parallax
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroSection = document.querySelector('.hero-bg');
        
        if (heroSection && scrollY < heroSection.offsetHeight) {
            const parallaxValue = scrollY * 0.5;
            const opacity = 1 - (scrollY / heroSection.offsetHeight) * 0.5;
            
            const activeImage = getActiveShoe();
            if (activeImage) {
                activeImage.style.opacity = opacity;
                activeImage.style.transform = `translateY(${-parallaxValue}px) rotate(-6deg) scale(${1 - scrollY / 2000})`;
            }
            
            // Animate text on scroll
            const heroHeadline = document.querySelector('.hero-headline');
            if (heroHeadline) {
                heroHeadline.style.opacity = opacity;
                heroHeadline.style.transform = `translateY(${-parallaxValue * 0.3}px)`;
            }
        }
        
        lastScrollY = scrollY;
    });
    
    // Intersection Observer for entrance animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe hero elements
    const heroElements = document.querySelectorAll('.hero-headline, .shoe-container, .hero-product-info');
    heroElements.forEach(el => observer.observe(el));
    
    // Add 3D hover effect to shoe container
    if (shoeContainer) {
        shoeContainer.addEventListener('mouseenter', () => {
            const activeImage = document.querySelector('.hero-product-slide.active .hero-product-image');
            if (activeImage) {
                activeImage.style.transition = 'transform 0.3s ease-out';
                activeImage.style.transform = 'rotate(-4deg) rotateY(5deg) rotateX(2deg) scale(1.05) translateZ(20px)';
            }
        });
        
        shoeContainer.addEventListener('mouseleave', () => {
            const activeImage = document.querySelector('.hero-product-slide.active .hero-product-image');
            if (activeImage) {
                activeImage.style.transition = 'transform 0.5s ease-out';
                activeImage.style.transform = 'rotate(-6deg) rotateY(0deg) rotateX(0deg) scale(1) translateZ(0px)';
            }
        });
    }
    
    // Add 3D entrance animation - observe for carousel changes
    const updateActiveImageAnimation = () => {
        const activeImage = document.querySelector('.hero-product-slide.active .hero-product-image');
        if (activeImage) {
            activeImage.style.animation = 'shoeEntrance 1.2s ease-out 0.3s both, float3D 8s ease-in-out infinite 1.5s';
        }
    };
    
    // Watch for carousel changes
    const carouselObserver = new MutationObserver(() => {
        updateActiveImageAnimation();
    });
    
    const carouselContainer = document.querySelector('.hero-carousel-container');
    if (carouselContainer) {
        carouselObserver.observe(carouselContainer, { 
            childList: true, 
            attributes: true, 
            attributeFilter: ['class'],
            subtree: true
        });
    }
    
    // Also watch for slide changes
    const slideObserver = new MutationObserver(() => {
        updateActiveImageAnimation();
    });
    
    const slides = document.querySelectorAll('.hero-product-slide');
    slides.forEach(slide => {
        slideObserver.observe(slide, { attributes: true, attributeFilter: ['class'] });
    });
    
    updateActiveImageAnimation();
}

// Add CSS for animate-in class
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.8s ease-out both;
    }
`;
document.head.appendChild(style);
