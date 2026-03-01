/* ============================================
   HERO SECTION PRODUCT CAROUSEL
   ============================================ */

class HeroCarousel {
    constructor() {
        this.products = [];
        this.currentIndex = 0;
        this.isTransitioning = false;
        this.autoPlayInterval = null;
        this.init();
    }

    async init() {
        await this.loadProducts();
        this.renderCarousel();
        this.startAutoPlay();
        this.attachEventListeners();
    }

    getHighResHeroImage(product) {
        const img = product.heroImage || product.image || '';
        if (!img) return `https://via.placeholder.com/800x800/1a1a1a/f0f0f0?text=${encodeURIComponent(product.name)}`;
        return img.replace(/w=\d+/i, 'w=800').replace(/h=\d+/i, 'h=800').replace(/q=\d+/i, 'q=95');
    }

    async loadProducts() {
        try {
            const response = await fetch('./data/products.json');
            const allProducts = await response.json();
            // Get featured products or first 5 products
            this.products = allProducts.filter(p => p.featured).slice(0, 5);
            if (this.products.length === 0) {
                this.products = allProducts.slice(0, 5);
            }
        } catch (error) {
            console.error('Error loading products:', error);
            // Fallback products
            this.products = [
                {
                    id: 1,
                    name: "NIKE AIR FORCE 01",
                    price: 160,
                    heroImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=520&h=520&fit=crop&q=90",
                    bgColor: "#2a1f1a"
                },
                {
                    id: 2,
                    name: "NIKE AIR MAX 90",
                    price: 120,
                    heroImage: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=520&h=520&fit=crop&q=90",
                    bgColor: "#1a1a2e"
                },
                {
                    id: 3,
                    name: "NIKE DUNK LOW",
                    price: 110,
                    heroImage: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=520&h=520&fit=crop&q=90",
                    bgColor: "#2d1b2e"
                }
            ];
        }
    }

    renderCarousel() {
        const heroSection = document.querySelector('.hero-bg');
        if (!heroSection) return;

        // Create carousel container
        const carouselContainer = heroSection.querySelector('.hero-carousel-container') || 
            this.createCarouselContainer();
        
        // Render all products
        carouselContainer.innerHTML = this.products.map((product, index) => `
            <div class="hero-product-slide ${index === 0 ? 'active' : ''}" 
                 data-index="${index}">
                <div class="hero-product-content">
                    <div class="hero-product-image-wrapper">
                        <div class="hero-product-3d-container">
                            <img src="${this.getHighResHeroImage(product)}" 
                                 alt="${product.name}"
                                 class="hero-product-image"
                                 onerror="this.src='https://via.placeholder.com/520x520/1a1a1a/f0f0f0?text=${encodeURIComponent(product.name)}'">
                            <div class="shoe-shadow-1"></div>
                            <div class="shoe-shadow-2"></div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Update product info for first product
        this.updateProductInfo(this.products[0]);
        
        // Update indicators
        this.updateIndicators();
    }

    createCarouselContainer() {
        const heroSection = document.querySelector('.hero-bg');
        const existingContainer = heroSection.querySelector('.hero-carousel-container');
        if (existingContainer) return existingContainer;

        const container = document.createElement('div');
        container.className = 'hero-carousel-container';
        
        const shoeContainer = heroSection.querySelector('.shoe-container');
        if (shoeContainer) {
            shoeContainer.appendChild(container);
        }
        
        return container;
    }

    updateProductInfo(product) {
        const productName = document.querySelector('.hero-product-info h2');
        const productPrice = document.querySelector('.hero-product-info p');
        
        if (productName) {
            productName.textContent = product.name + '.';
        }
        if (productPrice) {
            productPrice.textContent = `$${product.price}`;
        }
    }

    updateIndicators() {
        const indicatorContainer = document.querySelector('.carousel-indicators');
        if (!indicatorContainer) return;

        indicatorContainer.innerHTML = this.products.map((_, index) => `
            <button class="carousel-indicator-btn ${index === this.currentIndex ? 'active' : ''}" 
                    data-index="${index}"
                    aria-label="Go to slide ${index + 1}">
                <span class="carousel-indicator-dot"></span>
            </button>
        `).join('');

        // Attach click handlers
        indicatorContainer.querySelectorAll('.carousel-indicator-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.getAttribute('data-index'));
                this.goToSlide(index);
            });
        });
    }

    goToSlide(index, direction = 'next') {
        if (this.isTransitioning || index === this.currentIndex) return;
        
        this.isTransitioning = true;
        const slides = document.querySelectorAll('.hero-product-slide');
        const currentSlide = slides[this.currentIndex];
        const nextSlide = slides[index];

        if (!currentSlide || !nextSlide) {
            this.isTransitioning = false;
            return;
        }

        // Update active classes
        currentSlide.classList.remove('active');
        nextSlide.classList.add('active');

        // Animate transition with 3D effects
        if (direction === 'next') {
            nextSlide.style.transform = 'translateX(100%) translateZ(-200px) rotateY(45deg)';
            setTimeout(() => {
                nextSlide.style.transition = 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)';
                nextSlide.style.transform = 'translateX(0) translateZ(0) rotateY(0deg) rotateX(0deg)';
                currentSlide.style.transition = 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)';
                currentSlide.style.transform = 'translateX(-100%) translateZ(-200px) rotateY(-45deg)';
            }, 10);
        } else {
            nextSlide.style.transform = 'translateX(-100%) translateZ(-200px) rotateY(-45deg)';
            setTimeout(() => {
                nextSlide.style.transition = 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)';
                nextSlide.style.transform = 'translateX(0) translateZ(0) rotateY(0deg) rotateX(0deg)';
                currentSlide.style.transition = 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)';
                currentSlide.style.transform = 'translateX(100%) translateZ(-200px) rotateY(45deg)';
            }, 10);
        }

        // Update product info with fade
        const productInfo = document.querySelector('.hero-product-info');
        if (productInfo) {
            productInfo.style.opacity = '0';
            setTimeout(() => {
                this.updateProductInfo(this.products[index]);
                productInfo.style.transition = 'opacity 0.5s ease';
                productInfo.style.opacity = '1';
            }, 400);
        }

        this.currentIndex = index;
        this.updateIndicators();

        setTimeout(() => {
            this.isTransitioning = false;
        }, 800);
    }

    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.products.length;
        this.goToSlide(nextIndex, 'next');
    }

    prevSlide() {
        const prevIndex = (this.currentIndex - 1 + this.products.length) % this.products.length;
        this.goToSlide(prevIndex, 'prev');
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            if (!this.isTransitioning) {
                this.nextSlide();
            }
        }, 5000); // Change slide every 5 seconds
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    attachEventListeners() {
        // Pause on hover
        const heroSection = document.querySelector('.hero-bg');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => {
                this.stopAutoPlay();
            });
            
            heroSection.addEventListener('mouseleave', () => {
                this.startAutoPlay();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        if (heroSection) {
            heroSection.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            });

            heroSection.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                this.handleSwipe();
            });
        }

        this.handleSwipe = () => {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        };
    }
}

// Initialize carousel when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.heroCarousel = new HeroCarousel();
});
