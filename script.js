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
    // Click to highlight
    cameraItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Remove active from all
            cameraItems.forEach(i => {
                i.classList.remove('active');
                i.classList.remove('just-activated');
            });
            // Add active and just-activated to clicked
            item.classList.add('active');
            item.classList.add('just-activated');
            
            // Remove just-activated after animation completes
            setTimeout(() => {
                item.classList.remove('just-activated');
            }, 600);
            
            currentIndex = index;
            
            // Reset auto-rotate timer
            clearInterval(autoRotateInterval);
            startAutoRotate();
        });
    });
    
    // Auto-rotate function
    function rotateCamera() {
        cameraItems.forEach(i => {
            i.classList.remove('active');
            i.classList.remove('just-activated');
        });
        currentIndex = (currentIndex + 1) % cameraItems.length;
        cameraItems[currentIndex].classList.add('active');
        cameraItems[currentIndex].classList.add('just-activated');
        
        // Remove just-activated after animation completes
        setTimeout(() => {
            cameraItems[currentIndex].classList.remove('just-activated');
        }, 600);
    }
    
    // Start auto-rotate
    function startAutoRotate() {
        autoRotateInterval = setInterval(rotateCamera, 3000); // Change every 3 seconds
    }
    
    startAutoRotate();
}

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== MOBILE MENU TOGGLE =====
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
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && 
            !navLinks.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking on a link
    const navLinksItems = navLinks.querySelectorAll('a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}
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
            // Optionally unobserve after animation
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-animate attribute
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
            const statNumbers = entry.target.querySelectorAll('.stat-number, .stat-big');
            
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

// Only observe hero stats now (not reviews-stats)
document.querySelectorAll('.hero-stats').forEach(el => {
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
            
            // Add animation
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 200);
            
            // Show notification
            showNotification('Item added to cart!');
        }
    });
});

// ===== NOTIFICATION SYSTEM =====
function showNotification(message) {
    // Remove existing notification if any
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) {
        existingNotif.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: '#8b6f47',
        color: '#f5f1eb',
        padding: '20px 30px',
        borderRadius: '8px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
        zIndex: '10000',
        fontSize: '1rem',
        fontFamily: 'Helvetica Neue, sans-serif',
        animation: 'slideInRight 0.5s ease',
        opacity: '0',
        transform: 'translateX(100%)'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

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

// Add pulse animation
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

