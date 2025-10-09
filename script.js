// ===== PRELOAD QUALITY IMAGES =====
const img1 = new Image(); img1.src = 'demo_1.webp';
const img2 = new Image(); img2.src = 'demo_2.webp';
const img3 = new Image(); img3.src = 'demo_3.webp';
const img4 = new Image(); img4.src = 'demo_4.webp';
const img5 = new Image(); img5.src = 'demo_5.webp';
const img6 = new Image(); img6.src = 'demo_6.webp';
const img7 = new Image(); img7.src = 'demo_7.webp';
const img8 = new Image(); img8.src = 'demo_8.webp';
const img9 = new Image(); img9.src = 'demo_9.webp';

// ===== SWAP PLACEHOLDERS WITH REAL IMAGES =====
const qualitySection = document.querySelector('.quality-section');

if (qualitySection) {
    let imagesLoaded = false;
    
    const swapObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !imagesLoaded) {
                imagesLoaded = true;
                
                const columns = qualitySection.querySelectorAll('.parallax-column');
                columns.forEach(col => {
                    const images = JSON.parse(col.dataset.images);
                    const placeholders = col.querySelectorAll('.img-placeholder');
                    
                    placeholders.forEach((placeholder, i) => {
                        const img = document.createElement('img');
                        img.src = images[i];
                        img.alt = `Sample ${i + 1}`;
                        placeholder.replaceWith(img);
                    });
                });
                
                swapObserver.unobserve(qualitySection);
            }
        });
    }, { rootMargin: '400px' });
    
    swapObserver.observe(qualitySection);
}

// ===== CAMERA CAROUSEL =====
const cameraItems = document.querySelectorAll('.camera-item');
let currentIndex = 0;
let autoRotateInterval;

if (cameraItems.length > 0) {
    cameraItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            cameraItems.forEach(i => {
                i.classList.remove('active');
                i.classList.remove('just-activated');
            });
            item.classList.add('active');
            item.classList.add('just-activated');
            
            setTimeout(() => {
                item.classList.remove('just-activated');
            }, 600);
            
            currentIndex = index;
            
            clearInterval(autoRotateInterval);
            startAutoRotate();
        });
    });
    
    function rotateCamera() {
        cameraItems.forEach(i => {
            i.classList.remove('active');
            i.classList.remove('just-activated');
        });
        currentIndex = (currentIndex + 1) % cameraItems.length;
        cameraItems[currentIndex].classList.add('active');
        cameraItems[currentIndex].classList.add('just-activated');
        
        setTimeout(() => {
            cameraItems[currentIndex].classList.remove('just-activated');
        }, 600);
    }
    
    function startAutoRotate() {
        autoRotateInterval = setInterval(rotateCamera, 3000);
    }
    
    startAutoRotate();
}

// ===== NAVBAR & MOBILE MENU =====
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');
const dropdowns = document.querySelectorAll('.dropdown');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = navLinks.classList.contains('active');
        
        if (isActive) {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            navLinks.classList.add('active');
            mobileMenuBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
}

// Mobile dropdown toggle
dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    
    if (toggle) {
        toggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 968) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }
});

// Close mobile menu when clicking dropdown links
const dropdownLinks = document.querySelectorAll('.dropdown-menu a');
dropdownLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        dropdowns.forEach(d => d.classList.remove('active'));
    });
});

// Close mobile menu when clicking regular nav links
const regularNavLinks = document.querySelectorAll('.nav-links > li > a:not(.dropdown-toggle)');
regularNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        dropdowns.forEach(d => d.classList.remove('active'));
    }
});

// ===== SMOOTH SCROLL FOR NAVIGATION LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
});

// ===== PARALLAX EFFECT FOR HERO CIRCLES =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const circles = document.querySelectorAll('.hero-circle');
    
    circles.forEach((circle, index) => {
        const speed = 0.5 + (index * 0.2);
        circle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== STATS COUNTER ANIMATION =====
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const hasMP = text.includes('MP');
                const hasMin = text.includes('min');
                const hasP = text.includes('P');
                
                let finalValue;
                let suffix = '';
                
                if (hasMP) {
                    finalValue = parseInt(text);
                    suffix = 'MP';
                } else if (hasMin) {
                    finalValue = parseInt(text);
                    suffix = 'min';
                } else if (hasP) {
                    finalValue = parseInt(text);
                    suffix = 'P';
                } else if (text.includes('%')) {
                    finalValue = parseInt(text);
                    suffix = '%';
                } else if (text.includes('.')) {
                    finalValue = parseFloat(text);
                    suffix = '';
                } else {
                    finalValue = parseFloat(text.replace(/,/g, ''));
                    suffix = text.replace(/[0-9.,]/g, '');
                }
                
                animateValue(stat, 0, finalValue, 2000, suffix);
            });
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats, .review-stats').forEach(el => {
    statsObserver.observe(el);
});

function animateValue(element, start, end, duration, suffix = '') {
    const startTime = performance.now();
    const isDecimal = end % 1 !== 0;
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = start + (end - start) * easeOutQuart;
        
        if (isDecimal) {
            element.textContent = current.toFixed(1) + suffix;
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = end + suffix;
        }
    }
    
    requestAnimationFrame(update);
}

// ===== CTA BUTTON HANDLERS =====
const addToCartButtons = document.querySelectorAll('.btn-primary, .btn-large');

addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        if (button.textContent.includes('Add to Cart')) {
            e.preventDefault();
            
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 200);
            
            showNotification('Item added to cart!');
        }
    });
});
// ===== FEATURE CARD TILT EFFECT =====
const featureCards = document.querySelectorAll('.feature-card');

featureCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===== REVIEW CARDS HOVER EFFECT =====
const reviewCards = document.querySelectorAll('.review-card');

reviewCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.4s ease';
    });
});

// ===== IMAGE PLACEHOLDER HOVER EFFECT =====
const imagePlaceholders = document.querySelectorAll('.image-placeholder');

imagePlaceholders.forEach(placeholder => {
    placeholder.addEventListener('mouseenter', () => {
        placeholder.style.transform = 'scale(1.02)';
        placeholder.style.transition = 'transform 0.4s ease';
    });
    
    placeholder.addEventListener('mouseleave', () => {
        placeholder.style.transform = 'scale(1)';
    });
});

// ===== PRICE ANIMATION ON SCROLL =====
const priceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const priceElement = entry.target.querySelector('.price-current');
            if (priceElement) {
                priceElement.style.animation = 'pulse 1s ease';
            }
            priceObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const ctaSection = document.querySelector('.cta-section');
if (ctaSection) {
    priceObserver.observe(ctaSection);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== HERO STATS HOVER EFFECT =====
const statItems = document.querySelectorAll('.stat');

statItems.forEach(stat => {
    stat.addEventListener('mouseenter', () => {
        stat.style.transform = 'translateY(-5px)';
        stat.style.transition = 'transform 0.3s ease';
    });
    
    stat.addEventListener('mouseleave', () => {
        stat.style.transform = 'translateY(0)';
    });
});

// ===== LED SPECS STAGGER ANIMATION =====
const ledSpecs = document.querySelectorAll('.led-spec');

ledSpecs.forEach((spec, index) => {
    spec.style.animationDelay = `${index * 0.2}s`;
});

// ===== LED COMPARISON SLIDER =====
const comparisonContainer = document.querySelector('.comparison-container');

if (comparisonContainer) {
    const overlay = comparisonContainer.querySelector('.comparison-overlay');
    const handle = comparisonContainer.querySelector('.comparison-slider-handle');
    const button = comparisonContainer.querySelector('.slider-button');

    function updateSlider(x, y) {
        const containerRect = comparisonContainer.getBoundingClientRect();
        const offsetX = x - containerRect.left;
        const offsetY = y - containerRect.top;
        
        const percentage = Math.max(0, Math.min(100, (offsetX / containerRect.width) * 100));
        const clampedY = Math.max(0, Math.min(containerRect.height, offsetY));
        const yPercentage = (clampedY / containerRect.height) * 100;
        
        overlay.style.width = `${percentage}%`;
        handle.style.left = `${percentage}%`;
        button.style.top = `${yPercentage}%`;
    }

    comparisonContainer.addEventListener('mousemove', (e) => {
        updateSlider(e.clientX, e.clientY);
    });

    comparisonContainer.addEventListener('touchmove', (e) => {
        e.preventDefault();
        updateSlider(e.touches[0].clientX, e.touches[0].clientY);
    });
}

// ===== REVIEW VORTEX ANIMATION =====
const reviewVortex = document.getElementById('reviewVortex');
const reviewDetailCard = document.getElementById('reviewDetailCard');

if (reviewVortex) {
    const reviews = [
        { username: "photo_enthusiast_92", stars: 5, text: "Best purchase I've made this year! The quality is incredible and it's so easy to use." },
        { username: "urban_explorer", stars: 5, text: "Love the retro design. Gets compliments everywhere I go. Image quality is amazing too!" },
        { username: "creative_soul", stars: 4, text: "Great little camera. Battery life is solid and the LED light is super useful at night." },
        { username: "weekend_wanderer", stars: 5, text: "Perfect for travel! So compact and lightweight, I barely notice I'm wearing it." },
        { username: "tech_reviewer_24", stars: 5, text: "Impressive specs for the size. The 20MP sensor really delivers sharp images." },
        { username: "daily_shooter", stars: 5, text: "I use this every single day. It's become an essential part of my workflow." },
        { username: "vintage_vibes", stars: 5, text: "The aesthetic is perfection. Finally a camera that matches my style!" },
        { username: "content_maker", stars: 4, text: "Great for quick shots and social media content. Highly recommend for creators." },
        { username: "minimalist_life", stars: 5, text: "Everything I need, nothing I don't. Simple, elegant, effective." },
        { username: "street_photographer", stars: 5, text: "The wearable design means I never miss a shot. Always ready to capture the moment." },
        { username: "sunset_chaser", stars: 5, text: "Colors are vibrant and accurate. The filters add a nice touch too." },
        { username: "night_owl_pics", stars: 5, text: "The LED fill light is a game changer. I can finally take decent photos in low light!" },
        { username: "traveler_alex", stars: 4, text: "Took this on a month-long trip. Held up great and captured amazing memories." },
        { username: "design_lover", stars: 5, text: "Form and function in perfect harmony. This camera is a work of art." },
        { username: "casual_snapper", stars: 5, text: "Not a pro photographer but this makes me feel like one. So easy to get great shots!" }
    ];
    
    const numCards = 30;
    let cards = [];
    let animationPaused = false;
    let animationFrame;
    
    const statsOverlay = document.querySelector('.review-stats');
    let centerX, centerY, avoidWidth, avoidHeight;

    function updateCenterPosition() {
        const vortexRect = reviewVortex.getBoundingClientRect();
        const statsRect = statsOverlay.getBoundingClientRect();
        const headerRect = document.querySelector('.reviews-section .section-header').getBoundingClientRect();
        
        centerX = vortexRect.width / 2;
        centerY = (vortexRect.height / 2) - 120;
        
        avoidWidth = statsRect.width / 2 + 50;
        avoidHeight = statsRect.height / 2 + 150;
        
        const headerCenterX = headerRect.left + headerRect.width / 2 - vortexRect.left;
        const headerCenterY = headerRect.top + headerRect.height / 2 - vortexRect.top;
        const headerAvoidWidth = headerRect.width / 2 + 50;
        const headerAvoidHeight = headerRect.height / 2 + 50;
        
        return { headerCenterX, headerCenterY, headerAvoidWidth, headerAvoidHeight };
    }
    
    updateCenterPosition();
    window.addEventListener('resize', updateCenterPosition);
    
    for (let i = 0; i < numCards; i++) {
        const card = document.createElement('div');
        card.className = 'review-card-mini';
        card.textContent = '★';
        card.dataset.index = i;
        reviewVortex.appendChild(card);
        
        const baseRadius = 350 + Math.random() * 250;
        
        cards.push({
            element: card,
            angle: (i / numCards) * Math.PI * 2,
            height: (Math.random() * 350 - 100),
            radius: baseRadius,
            speed: 0.2 + Math.random() * 0.2
        });
        
        card.addEventListener('mouseenter', () => {
            animationPaused = true;
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
            
            const randomReview = reviews[Math.floor(Math.random() * reviews.length)];
            const detailCard = reviewDetailCard;
            const stars = '★'.repeat(randomReview.stars) + '☆'.repeat(5 - randomReview.stars);
            
            detailCard.querySelector('.detail-stars').textContent = stars;
            detailCard.querySelector('.detail-username').textContent = '@' + randomReview.username;
            detailCard.querySelector('.detail-text').textContent = randomReview.text;
            
            detailCard.style.display = 'block';
            detailCard.style.width = '350px';
            detailCard.style.opacity = '0';
            detailCard.offsetHeight;
            
            const cardRect = card.getBoundingClientRect();
            const containerRect = document.querySelector('.review-vortex-container').getBoundingClientRect();
            
            const cardCenterX = cardRect.left + cardRect.width / 2;
            const cardCenterY = cardRect.top + cardRect.height / 2;
            const containerCenterX = containerRect.left + containerRect.width / 2;
            const containerCenterY = containerRect.top + containerRect.height / 2;
            
            const isLeft = cardCenterX < containerCenterX;
            const isTop = cardCenterY < containerCenterY;
            
            let detailX, detailY;
            const detailWidth = 350;
            
            if (isTop) {
                if (isLeft) {
                    detailX = cardRect.right - containerRect.left + 15;
                    detailY = cardRect.bottom - containerRect.top + 15;
                } else {
                    detailX = cardRect.left - containerRect.left - detailWidth - 15;
                    detailY = cardRect.bottom - containerRect.top + 15;
                }
            } else {
                if (isLeft) {
                    detailX = cardRect.right - containerRect.left + 15;
                    detailY = cardRect.top - containerRect.top;
                } else {
                    detailX = cardRect.left - containerRect.left - detailWidth - 15;
                    detailY = cardRect.top - containerRect.top;
                }
            }
            
            detailCard.style.left = detailX + 'px';
            detailCard.style.top = detailY + 'px';
            detailCard.style.transform = 'none';
            detailCard.style.opacity = '1';
            
            card.classList.add('highlighted');
        });

        card.addEventListener('mouseleave', () => {
            animationPaused = false;
            animateVortex();
            
            reviewDetailCard.style.opacity = '0';
            reviewDetailCard.style.display = 'none';
            
            card.classList.remove('highlighted');
        });
    }
            
    function animateVortex() {
        if (animationPaused) return;
        
        const headerAvoid = updateCenterPosition();
        
        cards.forEach(card => {
            card.angle += card.speed * 0.01;
            
            let x = centerX + Math.cos(card.angle) * card.radius;
            const z = Math.sin(card.angle) * card.radius;
            let y = centerY + card.height + Math.sin(card.angle * 2) * 30;
            
            const distanceFromCenterX = Math.abs(x - centerX);
            const distanceFromCenterY = Math.abs(y - centerY);

            if (distanceFromCenterX < avoidWidth && distanceFromCenterY < avoidHeight) {
                if (x < centerX) {
                    x = centerX - avoidWidth - 10;
                } else {
                    x = centerX + avoidWidth + 10;
                }
            }

            const distanceFromHeaderX = Math.abs(x - headerAvoid.headerCenterX);
            const distanceFromHeaderY = Math.abs(y - headerAvoid.headerCenterY);

            if (distanceFromHeaderX < headerAvoid.headerAvoidWidth && distanceFromHeaderY < headerAvoid.headerAvoidHeight) {
                if (y < headerAvoid.headerCenterY) {
                    y = headerAvoid.headerCenterY - headerAvoid.headerAvoidHeight - 10;
                } else {
                    y = headerAvoid.headerCenterY + headerAvoid.headerAvoidHeight + 10;
                }
            }
            
            const scale = (z + 500) / 1000;
            const opacity = Math.max(0.4, scale);
            
            card.element.style.left = x + 'px';
            card.element.style.top = y + 'px';
            card.element.style.transform = `translateZ(${z}px) scale(${scale})`;
            card.element.style.opacity = opacity;
            card.element.style.zIndex = Math.floor(z);
        });
        
        animationFrame = requestAnimationFrame(animateVortex);
    }
    
    animateVortex();
}
// ===== CART OVERLAY =====
const cartIcon = document.querySelector('.cart-icon');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartBackdrop = document.querySelector('.cart-backdrop');
const checkoutBtn = document.querySelector('.cta-section .btn-primary');
const addToCartBtn = document.querySelector('.cta-section .btn-secondary');

// Track cart items
let cartItems = [];

if (cartIcon && cartOverlay) {
    // Open cart
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close cart - close button
    cartClose.addEventListener('click', () => {
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close cart - backdrop click
    cartBackdrop.addEventListener('click', () => {
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close cart - escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartOverlay.classList.contains('active')) {
            cartOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===== CHECKOUT VALIDATION =====
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        if (cartItems.length === 0) {
            // Show warning for empty cart
            showCartWarning();
        } else {
            // Proceed to checkout
            window.location.href = '#checkout';
        }
    });
}

// ===== ADD TO CART FUNCTIONALITY =====
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Add item to cart
        const item = {
            id: 'mini-cam-s150',
            name: 'Mini Cam S150',
            price: 39.99,
            quantity: 1,
            image: 'hero_product_image.png'
        };
        
        cartItems.push(item);
        
        // Show success notification
        showNotification('Item added to cart!');
        
        // Update cart display
        updateCartDisplay();
    });
}

// ===== SHOW CART WARNING =====
function showCartWarning() {
    const existingWarning = document.querySelector('.cart-warning');
    if (existingWarning) {
        existingWarning.remove();
    }
    
    const warning = document.createElement('div');
    warning.className = 'cart-warning';
    
    Object.assign(warning.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: '#fff',
        padding: '16px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.12)',
        border: '1px solid #e8dfd3',
        zIndex: '10001',
        maxWidth: '320px',
        opacity: '0',
        transform: 'translateX(50px)',
        transition: 'all 0.3s ease'
    });
    
    warning.innerHTML = `
        <div style="display: flex; gap: 12px; align-items: center;">
            <div style="width: 36px; height: 36px; background: rgba(217, 119, 6, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/>
                    <circle cx="12" cy="17" r="0.5" fill="#d97706"/>
                </svg>
            </div>
            <div style="flex: 1;">
                <div style="font-size: 0.95rem; color: #3e3229; font-weight: 600; font-family: 'Helvetica Neue', sans-serif; margin-bottom: 2px;">Cart is empty</div>
                <div style="font-size: 0.85rem; color: #6b5d52; font-family: 'Helvetica Neue', sans-serif;">Add items before checkout</div>
            </div>
            <button class="warning-close" style="width: 20px; height: 20px; border: none; background: transparent; color: #8b6f47; font-size: 1.3rem; cursor: pointer; line-height: 1; padding: 0; flex-shrink: 0;">×</button>
        </div>
    `;
    
    document.body.appendChild(warning);
    warning.offsetHeight;
    
    setTimeout(() => {
        warning.style.opacity = '1';
        warning.style.transform = 'translateX(0)';
    }, 10);
    
    const closeBtn = warning.querySelector('.warning-close');
    closeBtn.addEventListener('click', () => {
        warning.style.opacity = '0';
        warning.style.transform = 'translateX(50px)';
        setTimeout(() => warning.remove(), 300);
    });
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.color = '#6b5437';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.color = '#8b6f47';
    });
    
    setTimeout(() => {
        if (warning.parentElement) {
            warning.style.opacity = '0';
            warning.style.transform = 'translateX(50px)';
            setTimeout(() => warning.remove(), 300);
        }
    }, 4000);
}

// ===== UPDATE CART DISPLAY =====
function updateCartDisplay() {
    const cartContent = document.querySelector('.cart-content');
    const cartEmpty = document.querySelector('.cart-empty');
    
    if (cartItems.length === 0) {
        if (cartEmpty) {
            cartEmpty.style.display = 'flex';
        }
    } else {
        if (cartEmpty) {
            cartEmpty.style.display = 'none';
        }
        // You can add code here to display actual cart items
    }
}
// ===== UNIFIED NOTIFICATION SYSTEM =====
let currentNotification = null;

function showNotification(message, type = 'success') {
    // Remove existing notification immediately
    if (currentNotification && currentNotification.parentElement) {
        currentNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'unified-notification';
    currentNotification = notification;
    
    // Icon based on type
    const iconSVG = type === 'success' 
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <circle cx="12" cy="17" r="0.5" fill="#d97706"/>
          </svg>`;
    
    const iconBgColor = type === 'success' ? 'rgba(22, 163, 74, 0.1)' : 'rgba(217, 119, 6, 0.1)';
    
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: '#fff',
        padding: '16px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.12)',
        border: '1px solid #e8dfd3',
        zIndex: '10001',
        maxWidth: '320px',
        opacity: '0',
        transform: 'translateX(50px)',
        transition: 'all 0.3s ease'
    });
    
    notification.innerHTML = `
        <div style="display: flex; gap: 12px; align-items: center;">
            <div style="width: 36px; height: 36px; background: ${iconBgColor}; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                ${iconSVG}
            </div>
            <div style="flex: 1;">
                <div style="font-size: 0.95rem; color: #3e3229; font-weight: 600; font-family: 'Helvetica Neue', sans-serif;">${message}</div>
            </div>
            <button class="notif-close" style="width: 20px; height: 20px; border: none; background: transparent; color: #8b6f47; font-size: 1.3rem; cursor: pointer; line-height: 1; padding: 0; flex-shrink: 0;">×</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    notification.offsetHeight;
    
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    const closeBtn = notification.querySelector('.notif-close');
    closeBtn.addEventListener('click', () => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(50px)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
            if (currentNotification === notification) {
                currentNotification = null;
            }
        }, 300);
    });
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.color = '#6b5437';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.color = '#8b6f47';
    });
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(50px)';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
                if (currentNotification === notification) {
                    currentNotification = null;
                }
            }, 300);
        }
    }, 3000);
}

// ===== SHOW CART WARNING =====
function showCartWarning() {
    showNotification('Add items before checkout', 'warning');
}
// ===== PRODUCT MODAL =====
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.querySelector('.modal-backdrop');
const modalAddBtn = document.getElementById('modalAddToCart');
const mainProductImage = document.getElementById('mainProductImage');
const thumbnailSidebar = document.getElementById('thumbnailSidebar');
const magnifyContainer = document.getElementById('magnifyContainer');
const magnifyGlass = document.getElementById('magnifyGlass');
const colorOptions = document.querySelectorAll('.color-option');

let selectedColor = 'brown';
let selectedImage = 'hero_product_image.png';
let currentImageIndex = 0;

// All 8 product images (always displayed)
const allProductImages = [
    'product_1.webp',
    'product_2.webp', 
    'product_3.webp',
    'product_4.webp',
    'product_5.webp',
    'product_6.webp',
    'product_7.webp',
    'product_8.webp'
];

// Hero images by color
const heroImages = {
    brown: 'hero_product_image.png',
    black: 'hero_product_image_2.png',
    white: 'hero_product_image_3.png',
    green: 'hero_product_image_4.png'
};

function loadImages(color) {
    selectedColor = color;
    selectedImage = heroImages[color];
    
    // Set main image to hero image for selected color
    mainProductImage.src = heroImages[color];
    currentImageIndex = -1; // -1 indicates hero image
    
    // Generate thumbnails: hero image + 8 product images
    thumbnailSidebar.innerHTML = '';
    
    // Add hero image thumbnail
    const heroThumb = document.createElement('div');
    heroThumb.className = 'thumbnail-item active';
    heroThumb.innerHTML = `<img src="${heroImages[color]}" alt="Hero view">`;
    heroThumb.addEventListener('click', () => {
        currentImageIndex = -1;
        selectedImage = heroImages[color];
        mainProductImage.src = heroImages[color];
        document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
        heroThumb.classList.add('active');
    });
    thumbnailSidebar.appendChild(heroThumb);
    
    // Add all 8 product images
    allProductImages.forEach((img, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'thumbnail-item';
        thumb.innerHTML = `<img src="${img}" alt="View ${index + 1}">`;
        thumb.addEventListener('click', () => {
            currentImageIndex = index;
            selectedImage = img;
            mainProductImage.src = img;
            document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
        thumbnailSidebar.appendChild(thumb);
    });
}

// Open modal
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loadImages('brown');
        productModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

// Close modal
function closeModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && productModal.classList.contains('active')) {
        closeModal();
    }
});

// Color selection
colorOptions.forEach(option => {
    option.addEventListener('click', () => {
        colorOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        const color = option.dataset.color;
        loadImages(color);
    });
});

// Add to cart from modal
if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
        const item = {
            id: 'mini-cam-s150-' + selectedColor,
            name: 'Mini Cam S150',
            color: selectedColor,
            price: 39.99,
            quantity: 1,
            image: selectedImage
        };
        
        cartItems.push(item);
        showNotification('Added to cart', 'success');
        updateCartDisplay();
        closeModal();
    });
}

// Magnify functionality remains the same
if (magnifyContainer && magnifyGlass) {
    magnifyContainer.addEventListener('mousemove', (e) => {
        const rect = magnifyContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        magnifyGlass.style.left = (x - 75) + 'px';
        magnifyGlass.style.top = (y - 75) + 'px';
        
        const img = mainProductImage;
        const zoomLevel = 2.5;
        const bgPosX = -((x / rect.width) * img.naturalWidth * zoomLevel - 75);
        const bgPosY = -((y / rect.height) * img.naturalHeight * zoomLevel - 75);
        
        magnifyGlass.style.backgroundImage = `url('${img.src}')`;
        magnifyGlass.style.backgroundSize = `${img.naturalWidth * zoomLevel}px ${img.naturalHeight * zoomLevel}px`;
        magnifyGlass.style.backgroundPosition = `${bgPosX}px ${bgPosY}px`;
    });
}
// ===== UPDATE SUCCESS NOTIFICATION ICON =====
function showNotification(message, type = 'success') {
    if (currentNotification && currentNotification.parentElement) {
        currentNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'unified-notification';
    currentNotification = notification;
    
    const iconSVG = type === 'success' 
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
            <polyline points="20 6 9 17 4 12"/>
          </svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <circle cx="12" cy="17" r="0.5" fill="#d97706"/>
          </svg>`;
    
    const iconBgColor = type === 'success' ? 'rgba(22, 163, 74, 0.1)' : 'rgba(217, 119, 6, 0.1)';
    
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: '#fff',
        padding: '16px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.12)',
        border: '1px solid #e8dfd3',
        zIndex: '10001',
        maxWidth: '320px',
        opacity: '0',
        transform: 'translateX(50px)',
        transition: 'all 0.3s ease'
    });
    
    notification.innerHTML = `
        <div style="display: flex; gap: 12px; align-items: center;">
            <div style="width: 36px; height: 36px; background: ${iconBgColor}; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                ${iconSVG}
            </div>
            <div style="flex: 1;">
                <div style="font-size: 0.95rem; color: #3e3229; font-weight: 600; font-family: 'Helvetica Neue', sans-serif;">${message}</div>
            </div>
            <button class="notif-close" style="width: 20px; height: 20px; border: none; background: transparent; color: #8b6f47; font-size: 1.3rem; cursor: pointer; line-height: 1; padding: 0; flex-shrink: 0;">×</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    notification.offsetHeight;
    
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    const closeBtn = notification.querySelector('.notif-close');
    closeBtn.addEventListener('click', () => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(50px)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
            if (currentNotification === notification) {
                currentNotification = null;
            }
        }, 300);
    });
    
    closeBtn.addEventListener('mouseenter', () => closeBtn.style.color = '#6b5437');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.color = '#8b6f47');
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(50px)';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
                if (currentNotification === notification) {
                    currentNotification = null;
                }
            }, 300);
        }
    }, 3000);
}