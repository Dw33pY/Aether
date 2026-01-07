// Matrix Rain Effect
function createMatrixRain() {
    const matrixRain = document.getElementById('matrixRain');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    matrixRain.appendChild(canvas);
    
    const letters = "01";
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for(let i = 0; i < columns; i++) {
        drops[i] = 1;
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 16, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';
        
        for(let i = 0; i < drops.length; i++) {
            const text = letters[Math.floor(Math.random() * letters.length)];
            
            ctx.fillStyle = Math.random() > 0.5 ? '#0F0' : '#0FF';
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            
            drops[i]++;
        }
    }
    
    const matrixInterval = setInterval(drawMatrix, 33);
    
    // Store interval for cleanup
    window.matrixInterval = matrixInterval;
    
    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Holographic Cursor
function initHoloCursor() {
    if (window.matchMedia('(max-width: 768px)').matches) return;
    
    const cursor = document.querySelector('.holo-cursor');
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .gallery-item, .holo-card, .tech-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '60px';
            cursor.style.height = '60px';
            cursor.style.background = 'var(--hologram-gradient)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '24px';
            cursor.style.height = '24px';
        });
    });
}

// Animated Counter
function animateHoloCounters() {
    const counters = document.querySelectorAll('.stat-holo-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                setTimeout(updateCounter, 16);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Gallery Hover Effect
function initGallery() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const overlay = item.querySelector('.gallery-overlay');
            overlay.style.transform = 'translateY(0)';
        });
        
        item.addEventListener('mouseleave', () => {
            const overlay = item.querySelector('.gallery-overlay');
            overlay.style.transform = 'translateY(100%)';
        });
    });
}

// Form Submission
function initHoloForm() {
    const form = document.getElementById('holoForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Create holographic effect
        const btn = form.querySelector('.holo-submit-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-sync fa-spin"></i> Transmitting...';
        
        setTimeout(() => {
            // Show success effect
            btn.innerHTML = '<i class="fas fa-check"></i> Transmission Complete';
            btn.style.background = 'linear-gradient(45deg, #00ff00, #00ff88)';
            
            // Create holographic success animation
            const successEffect = document.createElement('div');
            successEffect.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: radial-gradient(circle at center, rgba(0, 243, 255, 0.2) 0%, transparent 70%);
                z-index: 9999;
                pointer-events: none;
                opacity: 0;
                animation: holoSuccess 1.5s ease-out;
            `;
            
            // Add animation style
            const style = document.createElement('style');
            style.textContent = `
                @keyframes holoSuccess {
                    0% { opacity: 0; transform: scale(0.5); filter: blur(20px); }
                    50% { opacity: 1; transform: scale(1); filter: blur(0px); }
                    100% { opacity: 0; transform: scale(1.5); filter: blur(20px); }
                }
            `;
            document.head.appendChild(style);
            document.body.appendChild(successEffect);
            
            // Reset after effect
            setTimeout(() => {
                successEffect.remove();
                style.remove();
                btn.innerHTML = originalText;
                btn.style.background = 'var(--hologram-gradient)';
                form.reset();
                alert('Transmission received! Our quantum design team will contact you within 24 hours.');
            }, 1500);
        }, 1000);
    });
}

// Parallax Scrolling
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Hero parallax
        const hero = document.querySelector('.holo-hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Gallery items parallax
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach((item, index) => {
            const speed = 0.3 + (index * 0.1);
            item.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
        });
    });
}

// Glitch Text Animation
function initGlitchText() {
    const glitchText = document.querySelector('.hero-glitch');
    
    setInterval(() => {
        glitchText.style.animation = 'none';
        setTimeout(() => {
            glitchText.style.animation = 'glitch 3s infinite';
        }, 10);
    }, 3000);
}

// VR Tour Button
function initVRTourButton() {
    const vrBtn = document.querySelector('.holo-actions .holo-btn');
    if (vrBtn) {
        vrBtn.addEventListener('click', () => {
            const vrEffect = document.createElement('div');
            vrEffect.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--hologram-gradient);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                color: var(--void-black);
                font-family: 'Space Grotesk', sans-serif;
                font-size: 3rem;
                font-weight: 700;
                text-align: center;
                opacity: 0;
                animation: vrEnter 2s ease-out;
            `;
            
            vrEffect.innerHTML = `
                <div style="text-align: center; padding: 50px;">
                    <div style="margin-bottom: 30px; font-size: 5rem;">🕶️</div>
                    <div>ENTERING QUANTUM VR</div>
                    <div style="font-size: 1.5rem; margin-top: 20px;">Initializing Holographic Interface...</div>
                </div>
            `;
            
            // Add animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes vrEnter {
                    0% { opacity: 0; transform: scale(0.8); filter: blur(20px); }
                    20% { opacity: 1; transform: scale(1); filter: blur(0px); }
                    80% { opacity: 1; transform: scale(1); filter: blur(0px); }
                    100% { opacity: 0; transform: scale(1.2); filter: blur(20px); }
                }
            `;
            
            document.head.appendChild(style);
            document.body.appendChild(vrEffect);
            
            setTimeout(() => {
                vrEffect.remove();
                style.remove();
                alert('VR experience loaded! Put on your headset to enter the quantum design space.');
            }, 2000);
        });
    }
}

// Holographic Card Interaction
function initHoloCards() {
    const cards = document.querySelectorAll('.holo-card .holo-btn');
    cards.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.holo-card');
            const title = card.querySelector('.holo-card-title').textContent;
            
            // Create holographic ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                width: 100px;
                height: 100px;
                background: var(--hologram-gradient);
                border-radius: 50%;
                pointer-events: none;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) scale(0);
                animation: holoRipple 0.6s ease-out;
                mix-blend-mode: screen;
            `;
            
            card.appendChild(ripple);
            
            // Add animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes holoRipple {
                    0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                    100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
            
            setTimeout(() => {
                ripple.remove();
                style.remove();
                alert(`Exploring ${title}...\n\nLoading detailed quantum design principles.`);
            }, 600);
        });
    });
}

// Technology Cards Interaction
function initTechCards() {
    const techCards = document.querySelectorAll('.tech-card');
    techCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.tech-icon');
            icon.style.transform = 'rotateY(180deg) scale(1.2)';
            icon.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.tech-icon');
            icon.style.transform = 'rotateY(0deg) scale(1)';
        });
    });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    createMatrixRain();
    initHoloCursor();
    initGallery();
    initHoloForm();
    initParallax();
    initGlitchText();
    initVRTourButton();
    initHoloCards();
    initTechCards();
    
    // Animate counters when hero section is in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateHoloCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.holo-hero'));
    
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    console.log('AETHER Futuristic Design initialized successfully!');
});

// Window Resize Handler
window.addEventListener('resize', () => {
    // Recreate matrix rain on resize
    const matrixRain = document.getElementById('matrixRain');
    if (matrixRain) {
        matrixRain.innerHTML = '';
        createMatrixRain();
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.matrixInterval) {
        clearInterval(window.matrixInterval);
    }
});
