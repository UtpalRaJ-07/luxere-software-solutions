/* ============================================
   LuxEre - Ultra Premium JavaScript
   Apple-Level Smooth Animations + Sound Effects
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    SmoothExperience.init();
    Preloader.init();
    Particles.init();
    Cursor.init();
    Navigation.init();
    Modals.init();
    Forms.init();
    CareersForm.init();
    TalentPortal.init();
    ApplicantPortal.init();
    Animations.init();
    Magnetic.init();
    Typewriter.init();
    BackToTop.init();
    StatsCounter.init();
    LazyLoad.init();
});

/* ============ BACK TO TOP BUTTON ============ */
const BackToTop = {
    button: null,
    
    init() {
        this.button = document.getElementById('backToTop');
        if (!this.button) return;
        
        // Show/hide on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        }, { passive: true });
        
        // Scroll to top on click
        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
};

/* ============ STATS COUNTER ANIMATION ============ */
const StatsCounter = {
    init() {
        const stats = document.querySelectorAll('.stat-item');
        if (!stats.length) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target.querySelector('.counter');
                    const target = parseInt(entry.target.dataset.count) || 0;
                    this.animateCounter(counter, target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(stat => observer.observe(stat));
    },
    
    animateCounter(element, target) {
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        requestAnimationFrame(updateCounter);
    }
};

/* ============ LAZY LOADING ============ */
const LazyLoad = {
    init() {
        // Lazy load images
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            }, { rootMargin: '50px' });
            
            images.forEach(img => {
                img.classList.add('lazy-load');
                imageObserver.observe(img);
            });
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
};

/* ============ APPLE-STYLE MINIMAL SOUND EFFECTS ============ */
const SoundFX = {
    audioContext: null,
    enabled: false, // Disabled by default

    init() {
        // Create audio context on first user interaction
        const initAudio = () => {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            document.removeEventListener('click', initAudio);
            document.removeEventListener('touchstart', initAudio);
        };

        document.addEventListener('click', initAudio);
        document.addEventListener('touchstart', initAudio);

        // Setup toggle button - start muted
        const btn = document.getElementById('soundToggle');
        if (btn) {
            btn.classList.add('muted'); // Start muted
            btn.addEventListener('click', () => this.toggle());
        }
    },

    play(type) {
        if (!this.audioContext || !this.enabled) return;

        // Resume context if suspended
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }

        switch (type) {
            case 'modalOpen':
                this.playModalOpen();
                break;
            case 'modalClose':
                this.playModalClose();
                break;
            case 'success':
                this.playSuccess();
                break;
            case 'error':
                this.playError();
                break;
            case 'send':
                this.playSend();
                break;
        }
    },

    // Subtle pop - like iPhone keyboard tick
    playModalOpen() {
        const ctx = this.audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.setValueAtTime(1800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08);
        osc.type = 'sine';

        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
    },

    // Soft close - gentle descending
    playModalClose() {
        const ctx = this.audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.06);
        osc.type = 'sine';

        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.08);
    },

    // Success chime - like iPhone payment success
    playSuccess() {
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Two-note success chime (like Apple Pay)
        [0, 0.12].forEach((delay, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.frequency.value = i === 0 ? 1047 : 1319; // C6, E6
            osc.type = 'sine';

            gain.gain.setValueAtTime(0, now + delay);
            gain.gain.linearRampToValueAtTime(0.12, now + delay + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.25);

            osc.start(now + delay);
            osc.stop(now + delay + 0.25);
        });
    },

    // Gentle error - soft low tone
    playError() {
        const ctx = this.audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.setValueAtTime(280, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.15);
        osc.type = 'sine';

        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.2);
    },

    // Send whoosh - like iMessage send
    playSend() {
        const ctx = this.audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.15);
        osc.type = 'sine';

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.18);
    },

    // Toggle sound on/off
    toggle() {
        this.enabled = !this.enabled;
        const btn = document.getElementById('soundToggle');
        if (btn) {
            btn.classList.toggle('muted', !this.enabled);
        }
        return this.enabled;
    }
};


/* ============ SMOOTH EXPERIENCE - APPLE LEVEL ============ */
const SmoothExperience = {
    init() {
        this.setupSmoothScroll();
        this.setupIntersectionAnimations();
        this.setupTouchOptimizations();
        this.setupPerformanceOptimizations();
    },

    setupSmoothScroll() {
        // Smooth scroll is handled by CSS scroll-behavior: smooth
        // This function is kept for potential future enhancements
    },

    setupIntersectionAnimations() {
        // Smooth reveal animations on scroll - only for non-critical elements
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        // Only add reveal to specific elements, not sections (to avoid hiding content)
        document.querySelectorAll('.service-item, .highlight-item').forEach(el => {
            el.classList.add('reveal-element');
            revealObserver.observe(el);
        });
    },

    setupTouchOptimizations() {
        // Detect touch device
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

        if (isTouchDevice) {
            document.body.classList.add('touch-device');
        }
    },

    setupPerformanceOptimizations() {
        // Throttle scroll events
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    // Parallax effect for gradient spheres
                    const scrolled = window.pageYOffset;
                    document.querySelectorAll('.gradient-sphere').forEach((sphere, i) => {
                        const speed = (i + 1) * 0.05;
                        sphere.style.transform = `translateY(${scrolled * speed}px)`;
                    });
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        // Optimize animations when tab is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                document.body.classList.add('reduce-motion');
            } else {
                document.body.classList.remove('reduce-motion');
            }
        });
    }
};

/* ============ PRELOADER ============ */
const Preloader = {
    init() {
        const preloader = document.getElementById('luxere-preloader');

        if (!preloader) return;

        // Hide preloader after 3 seconds
        setTimeout(() => {
            preloader.classList.add('hide');
            document.body.classList.remove('no-scroll');

            // Completely remove preloader after transition
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        }, 3000);
    }
};

/* ============ PARTICLES - DNA/CHAIN NETWORK (OPTIMIZED) ============ */
const Particles = {
    canvas: null,
    ctx: null,
    particles: [],
    mouse: { x: null, y: null, radius: 150 },
    connectionDistance: 150,
    isMobile: false,
    animationId: null,

    init() {
        this.canvas = document.getElementById('particles');
        if (!this.canvas) return;

        this.isMobile = window.innerWidth <= 768;
        this.ctx = this.canvas.getContext('2d');

        // Reduce particles on mobile for performance
        if (this.isMobile) {
            this.connectionDistance = 120;
            this.mouse.radius = 100;
        }

        this.resize();
        this.createParticles();
        this.animate();

        // Debounced resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.isMobile = window.innerWidth <= 768;
                this.resize();
                this.createParticles();
            }, 250);
        });

        // Only track mouse on desktop
        if (!this.isMobile) {
            window.addEventListener('mousemove', (e) => {
                this.mouse.x = e.clientX;
                this.mouse.y = e.clientY;
            }, { passive: true });

            window.addEventListener('mouseout', () => {
                this.mouse.x = null;
                this.mouse.y = null;
            });
        }

        // Pause animation when not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cancelAnimationFrame(this.animationId);
            } else {
                this.animate();
            }
        });
    },

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = document.body.scrollHeight;
    },

    createParticles() {
        // Fewer particles on mobile for smooth performance
        const divisor = this.isMobile ? 25000 : 12000;
        const count = Math.floor((this.canvas.width * this.canvas.height) / divisor);
        this.particles = [];

        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: this.isMobile ? Math.random() * 1 + 0.3 : Math.random() * 1.5 + 0.5,
                speedX: (Math.random() - 0.5) * (this.isMobile ? 0.2 : 0.4),
                speedY: (Math.random() - 0.5) * (this.isMobile ? 0.2 : 0.4),
                opacity: Math.random() * 0.4 + 0.15,
                pulseOffset: Math.random() * Math.PI * 2
            });
        }
    },

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const time = Date.now() * 0.001;

        this.particles.forEach((p, i) => {
            // Pulse effect
            const pulse = Math.sin(time * 2 + p.pulseOffset) * 0.3 + 1;

            // Mouse interaction - attract particles
            if (this.mouse.x && this.mouse.y) {
                const dx = this.mouse.x - p.x;
                const dy = this.mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < this.mouse.radius) {
                    const force = (this.mouse.radius - dist) / this.mouse.radius;
                    p.x += dx * force * 0.03;
                    p.y += dy * force * 0.03;
                }
            }

            // Gentle floating movement
            p.x += p.speedX + Math.sin(time + i) * 0.1;
            p.y += p.speedY + Math.cos(time + i) * 0.1;

            // Wrap around screen
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;

            // Draw particle dot
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(147, 51, 234, ${p.opacity})`;
            this.ctx.fill();

            // Connect nearby particles with lines
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < this.connectionDistance) {
                    const opacity = 0.15 * (1 - dist / this.connectionDistance);

                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(147, 51, 234, ${opacity})`;
                    this.ctx.lineWidth = 0.6;
                    this.ctx.stroke();
                }
            }
        });

        this.animationId = requestAnimationFrame(() => this.animate());
    }
};

/* ============ CURSOR ============ */
const Cursor = {
    cursor: null,
    follower: null,
    mouseX: 0,
    mouseY: 0,
    cursorX: 0,
    cursorY: 0,
    followerX: 0,
    followerY: 0,

    init() {
        this.cursor = document.querySelector('.cursor');
        this.follower = document.querySelector('.cursor-follower');

        if (!this.cursor || window.innerWidth <= 1024) return;

        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        document.addEventListener('mousedown', () => {
            this.follower.classList.add('clicking');
        });

        document.addEventListener('mouseup', () => {
            this.follower.classList.remove('clicking');
        });

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .service-item, .contact-card, .social-link');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.follower.classList.add('hover'));
            el.addEventListener('mouseleave', () => this.follower.classList.remove('hover'));
        });

        this.animate();
    },

    animate() {
        // Smooth follow
        this.cursorX += (this.mouseX - this.cursorX) * 0.5;
        this.cursorY += (this.mouseY - this.cursorY) * 0.5;
        this.followerX += (this.mouseX - this.followerX) * 0.12;
        this.followerY += (this.mouseY - this.followerY) * 0.12;

        this.cursor.style.left = this.cursorX + 'px';
        this.cursor.style.top = this.cursorY + 'px';
        this.follower.style.left = this.followerX + 'px';
        this.follower.style.top = this.followerY + 'px';

        requestAnimationFrame(() => this.animate());
    }
};


/* ============ NAVIGATION ============ */
const Navigation = {
    navbar: null,
    toggle: null,
    mobileMenu: null,

    init() {
        this.navbar = document.querySelector('.navbar');
        this.toggle = document.querySelector('.nav-toggle');
        this.mobileMenu = document.querySelector('.mobile-menu');

        // Scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        });

        // Mobile menu
        this.toggle.addEventListener('click', () => {
            this.toggle.classList.toggle('active');
            this.mobileMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        // Close on link click
        document.querySelectorAll('.menu-link').forEach(link => {
            link.addEventListener('click', () => {
                this.toggle.classList.remove('active');
                this.mobileMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });

        // Active link
        this.setupActiveLinks();

    },

    setupActiveLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const top = section.offsetTop - 100;
                if (window.scrollY >= top) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
};

/* ============ MODALS ============ */
const Modals = {
    init() {
        // Click handlers for modal triggers
        document.querySelectorAll('[data-modal]').forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const modalId = trigger.getAttribute('data-modal');
                this.open(modalId);
            });
        });

        // Service item clicks (including the expand button)
        document.querySelectorAll('.service-item').forEach(item => {
            item.addEventListener('click', (e) => {
                // Don't prevent if clicking on data-modal elements
                if (e.target.closest('[data-modal]')) return;

                const service = item.dataset.service;
                this.open('services');
                setTimeout(() => {
                    const tab = document.querySelector(`[data-tab="${service}"]`);
                    if (tab) tab.click();
                }, 100);
            });
        });

        // Close buttons
        document.querySelectorAll('.modal-close, .modal-close-btn, .modal-close-premium').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeAll();
            });
        });

        // Backdrop click
        document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
            backdrop.addEventListener('click', () => this.closeAll());
        });

        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeAll();
        });

        // Service tabs
        this.setupTabs();
    },

    open(id) {
        const modal = document.getElementById(`modal-${id}`);
        if (modal) {
            modal.classList.add('active');
            // Scroll modal to top
            modal.scrollTop = 0;
            // Also scroll window to top of modal
            window.scrollTo(0, 0);
            document.body.style.overflow = 'hidden';
        }
    },

    closeAll() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    },

    setupTabs() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                btn.classList.add('active');
                const tabContent = document.getElementById(`tab-${tab}`);
                if (tabContent) tabContent.classList.add('active');
            });
        });
    }
};

/* ============ FORMS - PREMIUM ============ */
const Forms = {
    init() {
        const contactForm = document.getElementById('contactForm');

        if (contactForm) {
            // Character counter for textarea
            const textarea = document.getElementById('message');
            const charCount = document.getElementById('charCount');

            if (textarea && charCount) {
                textarea.addEventListener('input', () => {
                    const count = textarea.value.length;
                    charCount.textContent = count;

                    const counter = charCount.parentElement;
                    counter.classList.remove('warning', 'error');
                    if (count > 400) counter.classList.add('warning');
                    if (count > 500) counter.classList.add('error');
                });
            }

            // Enhanced field interactions
            const fields = contactForm.querySelectorAll('.form-field');
            fields.forEach(field => {
                const input = field.querySelector('input, select, textarea');
                if (!input) return;

                // Focus effects
                input.addEventListener('focus', () => {
                    field.classList.add('focused');
                });

                input.addEventListener('blur', () => {
                    field.classList.remove('focused');
                    this.validateField(field, input);
                });

                input.addEventListener('input', () => {
                    field.classList.remove('error');
                });

                // Select change
                if (input.tagName === 'SELECT') {
                    input.addEventListener('change', () => {
                        field.classList.remove('error');
                    });
                }
            });

            // Form submission
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();

                // Validate all fields
                let isValid = true;
                fields.forEach(field => {
                    const input = field.querySelector('input, select, textarea');
                    if (input && !this.validateField(field, input)) {
                        isValid = false;
                    }
                });

                if (!isValid) {
                    // Shake the form and play error sound
                    contactForm.classList.add('shake');
                    SoundFX.play('error');
                    setTimeout(() => contactForm.classList.remove('shake'), 500);
                    return;
                }

                const btn = contactForm.querySelector('.submit-btn-premium');
                btn.classList.add('loading');
                btn.disabled = true;

                // Play send sound
                SoundFX.play('send');

                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 2000));

                btn.classList.remove('loading');
                btn.classList.add('success');

                // Play success sound
                SoundFX.play('success');

                // Wait for success animation
                await new Promise(resolve => setTimeout(resolve, 1500));

                btn.classList.remove('success');
                btn.disabled = false;
                contactForm.reset();

                // Reset char counter
                if (charCount) charCount.textContent = '0';

                // Close contact modal, open success with confetti
                Modals.closeAll();
                setTimeout(() => {
                    Modals.open('success');
                    this.triggerConfetti();
                }, 300);
            });
        }
    },

    validateField(field, input) {
        let isValid = true;

        if (input.required && !input.value.trim()) {
            isValid = false;
        }

        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
            }
        }

        if (!isValid) {
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }

        return isValid;
    },

    triggerConfetti() {
        const colors = ['#a855f7', '#06b6d4', '#ec4899', '#22c55e', '#fbbf24'];
        const container = document.querySelector('.success-modal');
        if (!container) return;

        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            const size = Math.random() * 10 + 5;
            const isCircle = Math.random() > 0.5;

            confetti.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${isCircle ? size : size * 0.4}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -20px;
                border-radius: ${isCircle ? '50%' : '2px'};
                transform: rotate(${Math.random() * 360}deg);
                animation: confettiFall ${Math.random() * 2 + 2}s ease-out forwards;
                animation-delay: ${Math.random() * 0.5}s;
                pointer-events: none;
                z-index: 100;
            `;
            container.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }
    }
};

/* ============ ANIMATIONS ============ */
const Animations = {
    init() {
        // Reveal on scroll
        const reveals = document.querySelectorAll('.reveal');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, { threshold: 0.1, rootMargin: '-50px' });

        reveals.forEach(el => observer.observe(el));

        // Parallax spheres
        this.setupParallax();

        // Card glow effect
        this.setupCardGlow();
    },

    setupParallax() {
        const spheres = document.querySelectorAll('.gradient-sphere');

        window.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth - 0.5;
            const y = e.clientY / window.innerHeight - 0.5;

            spheres.forEach((sphere, i) => {
                const speed = (i + 1) * 30;
                sphere.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    },

    setupCardGlow() {
        document.querySelectorAll('.contact-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                card.style.setProperty('--x', x + '%');
                card.style.setProperty('--y', y + '%');
            });
        });
    }
};

/* ============ MAGNETIC ============ */
const Magnetic = {
    init() {
        if (window.innerWidth <= 1024) return;

        document.querySelectorAll('.magnetic').forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate(0, 0)';
            });
        });
    }
};

/* ============ TYPEWRITER ============ */
const Typewriter = {
    element: null,
    texts: [
        'Available for new projects',
        'Building digital excellence',
        'Transforming ideas to reality'
    ],
    textIndex: 0,
    charIndex: 0,
    isDeleting: false,

    init() {
        this.element = document.querySelector('.typewriter');
        if (!this.element) return;

        setTimeout(() => this.type(), 3000);
    },

    type() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let delay = this.isDeleting ? 30 : 80;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            delay = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            delay = 500;
        }

        setTimeout(() => this.type(), delay);
    }
};

/* ============ CONSOLE BRANDING ============ */
console.log(
    '%c LuxEre Software Solutions ',
    'background: linear-gradient(135deg, #a855f7, #06b6d4); color: white; font-size: 24px; padding: 15px 30px; border-radius: 10px; font-weight: bold;'
);
console.log(
    '%c Premium Digital Solutions ',
    'color: #a855f7; font-size: 14px; padding: 5px;'
);


/* ============ CAREERS FORM WITH FIREBASE ============ */
const CareersForm = {
    db: null,
    auth: null,

    init() {
        // =====================================================
        // FIREBASE CONFIGURATION - REPLACE WITH YOUR OWN VALUES
        // =====================================================
        // To set up Firebase:
        // 1. Go to https://console.firebase.google.com/
        // 2. Create a new project (or use existing)
        // 3. Enable Authentication (Google provider)
        // 4. Enable Firestore Database
        // 5. Copy your config values below
        // =====================================================
        
        const firebaseConfig = {
            apiKey: "AIzaSyA_ayAe3Te05jstIX8MMu31x9JHA182aTU",
            authDomain: "luxere-careers.firebaseapp.com",
            projectId: "luxere-careers",
            storageBucket: "luxere-careers.firebasestorage.app",
            messagingSenderId: "74687721166",
            appId: "1:74687721166:web:df27953a9ab5fa758caa9f",
            measurementId: "G-HK4TMJDG26"
        };

        // Check if Firebase is loaded and config is set
        if (typeof firebase !== 'undefined') {
            // Check if config has been updated from placeholder values
            const isConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY";
            
            if (isConfigured) {
                // Initialize Firebase if not already initialized
                if (!firebase.apps.length) {
                    firebase.initializeApp(firebaseConfig);
                }
                this.db = firebase.firestore();
                this.auth = firebase.auth();
                console.log('%c Firebase Connected! ', 'background: #22c55e; color: white; padding: 5px 10px; border-radius: 5px;');
            } else {
                console.log('%c Firebase not configured ', 'background: #fbbf24; color: black; padding: 5px 10px; border-radius: 5px;');
                console.log('To enable job applications storage:');
                console.log('1. Create a Firebase project at https://console.firebase.google.com/');
                console.log('2. Enable Firestore Database');
                console.log('3. Update firebaseConfig in js/main.js with your credentials');
            }
        }

        this.setupGoogleLogin();
        this.setupFormSubmission();
    },

    setupGoogleLogin() {
        // Google Login for careers form
        const googleBtn = document.getElementById('googleLoginBtn');
        if (googleBtn) {
            googleBtn.addEventListener('click', () => this.loginWithGoogle());
        }

        // Handle redirect result after Google login
        if (this.auth) {
            this.auth.getRedirectResult().then((result) => {
                if (result.user) {
                    // Auto-fill form with Google data
                    this.fillFormWithUserData({
                        name: result.user.displayName,
                        email: result.user.email
                    });
                    this.showToast('Logged in with Google! Form auto-filled.', 'success');
                    
                    // Open careers modal if it was closed
                    Modals.open('careers');
                }
            }).catch((error) => {
                if (error.code) {
                    console.error('Redirect result error:', error);
                }
            });
        }
    },

    async loginWithGoogle() {
        if (!this.auth) {
            this.showConfigAlert();
            return;
        }

        try {
            const provider = new firebase.auth.GoogleAuthProvider();
            
            // Use redirect instead of popup (more reliable, not blocked)
            await this.auth.signInWithRedirect(provider);
            
        } catch (error) {
            console.error('Google login error:', error);
            
            // Show more specific error messages
            let errorMessage = 'Google login failed. Please fill manually.';
            
            if (error.code === 'auth/popup-blocked') {
                errorMessage = 'Popup blocked! Please allow popups for this site.';
            } else if (error.code === 'auth/popup-closed-by-user') {
                errorMessage = 'Login cancelled. Please try again.';
            } else if (error.code === 'auth/unauthorized-domain') {
                errorMessage = 'Domain not authorized. Add localhost to Firebase Auth settings.';
            } else if (error.code === 'auth/operation-not-allowed') {
                errorMessage = 'Google sign-in not enabled. Enable it in Firebase Console.';
            }
            
            this.showToast(errorMessage, 'error');
            console.log('Error code:', error.code);
            console.log('Error message:', error.message);
        }
    },
    
    showConfigAlert() {
        this.showToast('Firebase not configured. Please fill form manually.', 'info');
    },
    
    showToast(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        toast.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            padding: 15px 25px;
            background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 0.95rem;
            font-weight: 500;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            z-index: 100000;
            animation: toastSlide 0.4s ease;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'toastSlideOut 0.4s ease forwards';
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    },

    fillFormWithUserData(data) {
        if (data.name) {
            const nameField = document.getElementById('applicantName');
            if (nameField) nameField.value = data.name;
        }
        if (data.email) {
            const emailField = document.getElementById('applicantEmail');
            if (emailField) emailField.value = data.email;
        }
    },

    setupFormSubmission() {
        const careersForm = document.getElementById('careersForm');
        if (!careersForm) return;

        careersForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const btn = careersForm.querySelector('.submit-btn-premium');
            btn.classList.add('loading');
            btn.disabled = true;

            // Collect form data
            const formData = {
                // Personal Info
                name: document.getElementById('applicantName')?.value || '',
                email: document.getElementById('applicantEmail')?.value || '',
                phone: document.getElementById('applicantPhone')?.value || '',
                location: document.getElementById('applicantLocation')?.value || '',

                // Professional Links
                linkedin: document.getElementById('linkedinProfile')?.value || '',
                github: document.getElementById('githubProfile')?.value || '',
                portfolio: document.getElementById('portfolioLink')?.value || '',
                resume: document.getElementById('resumeLink')?.value || '',

                // Education
                qualification: document.getElementById('highestQualification')?.value || '',
                college: document.getElementById('collegeName')?.value || '',
                graduationYear: document.getElementById('graduationYear')?.value || '',
                cgpa: document.getElementById('cgpaPercentage')?.value || '',

                // Experience
                experienceLevel: document.getElementById('experienceLevel')?.value || '',
                currentCompany: document.getElementById('currentCompany')?.value || '',
                currentRole: document.getElementById('currentRole')?.value || '',
                noticePeriod: document.getElementById('noticePeriod')?.value || '',

                // Skills & Position
                position: document.getElementById('applyingFor')?.value || '',
                expectedSalary: document.getElementById('expectedSalary')?.value || '',
                skills: document.getElementById('primarySkills')?.value || '',
                whyJoin: document.getElementById('whyJoin')?.value || '',

                // Metadata
                appliedAt: new Date().toISOString(),
                status: 'pending'
            };

            try {
                // Save to Firebase if configured
                if (this.db) {
                    await this.db.collection('job_applications').add(formData);
                    console.log('%c Application saved to Firebase! ', 'background: #22c55e; color: white; padding: 5px 10px; border-radius: 5px;');
                } else {
                    // If Firebase not configured, log to console and send via email
                    console.log('%c Application Data (Firebase not configured): ', 'background: #fbbf24; color: black; padding: 5px 10px; border-radius: 5px;');
                    console.table(formData);
                    
                    // You can also send via mailto or a backend service
                    // For now, we'll just show success
                }

                // Play success sound
                SoundFX.play('success');

                btn.classList.remove('loading');
                btn.classList.add('success');

                // Wait for success animation
                await new Promise(resolve => setTimeout(resolve, 1500));

                btn.classList.remove('success');
                btn.disabled = false;
                careersForm.reset();

                // Close careers modal, open success
                Modals.closeAll();
                setTimeout(() => {
                    Modals.open('success');
                }, 300);

            } catch (error) {
                console.error('Error submitting application:', error);
                SoundFX.play('error');
                btn.classList.remove('loading');
                btn.disabled = false;
                this.showToast('Error submitting. Please try again.', 'error');
            }
        });
    }
};

/* ============ TALENT ACQUISITION PORTAL ============ */
const TalentPortal = {
    db: null,
    auth: null,
    currentUser: null,
    applications: [],
    currentFilter: 'all',
    selectedApplication: null,
    
    // Authorized HR emails (add your HR team emails here)
    authorizedEmails: [
        'luxeresoftwaresolutions@gmail.com',
        'hr@luxere.com',
        // Add more authorized HR emails
    ],

    init() {
        // Wait for Firebase to be initialized
        if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
            this.db = firebase.firestore();
            this.auth = firebase.auth();
            this.setupAuthListener();
            this.setupEventListeners();
        }
    },

    setupAuthListener() {
        this.auth.onAuthStateChanged((user) => {
            if (user && this.isAuthorized(user.email)) {
                this.currentUser = user;
                this.showDashboard();
                this.loadApplications();
                
                // Check if we just logged in (modal might be open)
                const talentModal = document.getElementById('modal-talent-portal');
                if (talentModal && talentModal.classList.contains('active')) {
                    this.showToast('Welcome to HR Portal!', 'success');
                }
            } else if (user && !this.isAuthorized(user.email)) {
                // User logged in but not authorized
                this.auth.signOut();
                this.showToast('Access denied. Your email is not authorized for HR Portal.', 'error');
                this.currentUser = null;
                this.showLogin();
            } else {
                this.currentUser = null;
                this.showLogin();
            }
        });
    },

    isAuthorized(email) {
        // Check if email is in authorized list (case-insensitive)
        return this.authorizedEmails.some(e => e.toLowerCase() === email.toLowerCase());
    },

    setupEventListeners() {
        // HR Google Login
        const hrLoginBtn = document.getElementById('hrGoogleLoginBtn');
        if (hrLoginBtn) {
            hrLoginBtn.addEventListener('click', () => this.loginHR());
        }

        // HR Logout
        const hrLogoutBtn = document.getElementById('hrLogoutBtn');
        if (hrLogoutBtn) {
            hrLogoutBtn.addEventListener('click', () => this.logoutHR());
        }

        // Filter tabs
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.renderApplications();
            });
        });

        // Update status button
        const updateStatusBtn = document.getElementById('updateStatusBtn');
        if (updateStatusBtn) {
            updateStatusBtn.addEventListener('click', () => this.updateApplicationStatus());
        }

        // HR Portal button
        const hrPortalBtn = document.querySelector('.hr-portal-float');
        if (hrPortalBtn) {
            hrPortalBtn.addEventListener('click', () => {
                Modals.open('talent-portal');
            });
        }
    },

    async loginHR() {
        try {
            const provider = new firebase.auth.GoogleAuthProvider();
            
            // Use redirect instead of popup (more reliable)
            await this.auth.signInWithRedirect(provider);
            
        } catch (error) {
            console.error('HR login error:', error);
            this.showToast('Login failed. Please try again.', 'error');
        }
    },

    async logoutHR() {
        try {
            await this.auth.signOut();
            this.currentUser = null;
            this.showLogin();
            this.showToast('Logged out successfully', 'info');
        } catch (error) {
            console.error('Logout error:', error);
        }
    },

    showLogin() {
        const loginSection = document.getElementById('talentLoginSection');
        const dashboardSection = document.getElementById('talentDashboardSection');
        
        if (loginSection) loginSection.style.display = 'block';
        if (dashboardSection) dashboardSection.style.display = 'none';
    },

    showDashboard() {
        const loginSection = document.getElementById('talentLoginSection');
        const dashboardSection = document.getElementById('talentDashboardSection');
        
        if (loginSection) loginSection.style.display = 'none';
        if (dashboardSection) dashboardSection.style.display = 'block';

        // Update user info
        if (this.currentUser) {
            const photo = document.getElementById('hrUserPhoto');
            const name = document.getElementById('hrUserName');
            
            if (photo) photo.src = this.currentUser.photoURL || '';
            if (name) name.textContent = this.currentUser.displayName || this.currentUser.email;
        }
    },

    async loadApplications() {
        if (!this.db) return;

        try {
            const snapshot = await this.db.collection('job_applications')
                .orderBy('appliedAt', 'desc')
                .get();

            this.applications = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            this.updateStats();
            this.renderApplications();
        } catch (error) {
            console.error('Error loading applications:', error);
            this.showToast('Error loading applications', 'error');
        }
    },

    updateStats() {
        const stats = {
            pending: 0,
            reviewing: 0,
            shortlisted: 0,
            rejected: 0
        };

        this.applications.forEach(app => {
            if (stats.hasOwnProperty(app.status)) {
                stats[app.status]++;
            }
        });

        document.getElementById('pendingCount').textContent = stats.pending;
        document.getElementById('reviewingCount').textContent = stats.reviewing;
        document.getElementById('shortlistedCount').textContent = stats.shortlisted;
        document.getElementById('rejectedCount').textContent = stats.rejected;
    },

    renderApplications() {
        const container = document.getElementById('applicationsList');
        if (!container) return;

        const filtered = this.currentFilter === 'all' 
            ? this.applications 
            : this.applications.filter(app => app.status === this.currentFilter);

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="no-applications">
                    <i class="fas fa-inbox"></i>
                    <p>No applications found</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(app => `
            <div class="application-card" data-id="${app.id}">
                <div class="applicant-info">
                    <div class="applicant-avatar">${this.getInitials(app.name)}</div>
                    <div class="applicant-details">
                        <h4>${app.name || 'Unknown'}</h4>
                        <p>${app.position || 'No position specified'} • ${app.experienceLevel || 'N/A'}</p>
                    </div>
                </div>
                <div class="applicant-meta">
                    <div class="meta-item">
                        <span>Applied</span>
                        <span>${this.formatDate(app.appliedAt)}</span>
                    </div>
                    <span class="status-badge ${app.status}">${app.status}</span>
                </div>
            </div>
        `).join('');

        // Add click listeners to cards
        container.querySelectorAll('.application-card').forEach(card => {
            card.addEventListener('click', () => {
                const appId = card.dataset.id;
                this.openApplicationDetail(appId);
            });
        });
    },

    getInitials(name) {
        if (!name) return '?';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    },

    formatDate(dateString) {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        });
    },

    openApplicationDetail(appId) {
        const app = this.applications.find(a => a.id === appId);
        if (!app) return;

        this.selectedApplication = app;

        // Update modal content
        document.getElementById('detailApplicantName').textContent = app.name || 'Unknown';
        
        const statusBadge = document.getElementById('detailStatusBadge');
        statusBadge.className = `status-badge ${app.status}`;
        statusBadge.textContent = app.status;

        // Set status select
        document.getElementById('statusSelect').value = app.status;

        // Build detail sections
        const detailsBody = document.getElementById('applicationDetailsBody');
        detailsBody.innerHTML = `
            <div class="detail-section">
                <h5><i class="fas fa-user"></i> Personal Information</h5>
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Email</label>
                        <a href="mailto:${app.email}">${app.email || 'N/A'}</a>
                    </div>
                    <div class="detail-item">
                        <label>Phone</label>
                        <a href="tel:${app.phone}">${app.phone || 'N/A'}</a>
                    </div>
                    <div class="detail-item">
                        <label>Location</label>
                        <span>${app.location || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>Applied On</label>
                        <span>${this.formatDate(app.appliedAt)}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h5><i class="fas fa-briefcase"></i> Position & Experience</h5>
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Position</label>
                        <span>${app.position || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>Experience Level</label>
                        <span>${app.experienceLevel || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>Current Company</label>
                        <span>${app.currentCompany || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>Current Role</label>
                        <span>${app.currentRole || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>Notice Period</label>
                        <span>${app.noticePeriod || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>Expected Salary</label>
                        <span>${app.expectedSalary || 'N/A'}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h5><i class="fas fa-graduation-cap"></i> Education</h5>
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Qualification</label>
                        <span>${app.qualification || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>College</label>
                        <span>${app.college || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>Graduation Year</label>
                        <span>${app.graduationYear || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <label>CGPA/Percentage</label>
                        <span>${app.cgpa || 'N/A'}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h5><i class="fas fa-code"></i> Skills</h5>
                <div class="detail-grid">
                    <div class="detail-item full-width">
                        <label>Primary Skills</label>
                        <span>${app.skills || 'N/A'}</span>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h5><i class="fas fa-link"></i> Links</h5>
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>LinkedIn</label>
                        ${app.linkedin ? `<a href="${app.linkedin}" target="_blank">View Profile</a>` : '<span>N/A</span>'}
                    </div>
                    <div class="detail-item">
                        <label>GitHub</label>
                        ${app.github ? `<a href="${app.github}" target="_blank">View Profile</a>` : '<span>N/A</span>'}
                    </div>
                    <div class="detail-item">
                        <label>Portfolio</label>
                        ${app.portfolio ? `<a href="${app.portfolio}" target="_blank">View Portfolio</a>` : '<span>N/A</span>'}
                    </div>
                    <div class="detail-item">
                        <label>Resume</label>
                        ${app.resume ? `<a href="${app.resume}" target="_blank">View Resume</a>` : '<span>N/A</span>'}
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h5><i class="fas fa-comment"></i> Why Join LuxEre</h5>
                <div class="detail-grid">
                    <div class="detail-item full-width">
                        <span>${app.whyJoin || 'N/A'}</span>
                    </div>
                </div>
            </div>
        `;

        Modals.open('application-detail');
    },

    async updateApplicationStatus() {
        if (!this.selectedApplication || !this.db) return;

        const newStatus = document.getElementById('statusSelect').value;
        const btn = document.getElementById('updateStatusBtn');
        
        btn.disabled = true;
        btn.innerHTML = '<span class="btn-text">Updating...</span>';

        try {
            await this.db.collection('job_applications')
                .doc(this.selectedApplication.id)
                .update({ 
                    status: newStatus,
                    updatedAt: new Date().toISOString(),
                    updatedBy: this.currentUser?.email || 'unknown'
                });

            // Update local data
            this.selectedApplication.status = newStatus;
            const index = this.applications.findIndex(a => a.id === this.selectedApplication.id);
            if (index !== -1) {
                this.applications[index].status = newStatus;
            }

            // Update UI
            const statusBadge = document.getElementById('detailStatusBadge');
            statusBadge.className = `status-badge ${newStatus}`;
            statusBadge.textContent = newStatus;

            this.updateStats();
            this.renderApplications();

            this.showToast(`Status updated to "${newStatus}"`, 'success');
        } catch (error) {
            console.error('Error updating status:', error);
            this.showToast('Error updating status', 'error');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<span class="btn-text">Update Status</span><span class="btn-icon"><i class="fas fa-save"></i></span>';
        }
    },

    showToast(message, type = 'info') {
        CareersForm.showToast(message, type);
    }
};

/* ============ APPLICANT PORTAL - TRACK APPLICATION ============ */
const ApplicantPortal = {
    db: null,
    auth: null,
    currentUser: null,
    myApplications: [],

    init() {
        // Wait for Firebase to be initialized
        if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
            this.db = firebase.firestore();
            this.auth = firebase.auth();
            this.setupEventListeners();
            this.setupAuthListener();
        }
    },

    setupAuthListener() {
        // Listen for auth state changes specific to applicant portal
        this.auth.onAuthStateChanged((user) => {
            if (user) {
                // Check if applicant portal is open
                const applicantModal = document.getElementById('modal-applicant-portal');
                if (applicantModal && applicantModal.classList.contains('active')) {
                    this.currentUser = user;
                    this.showStatusSection();
                    this.loadMyApplications();
                }
            }
        });
    },

    setupEventListeners() {
        // Applicant Google Login
        const applicantLoginBtn = document.getElementById('applicantGoogleLoginBtn');
        if (applicantLoginBtn) {
            applicantLoginBtn.addEventListener('click', () => this.loginApplicant());
        }

        // Applicant Logout
        const applicantLogoutBtn = document.getElementById('applicantLogoutBtn');
        if (applicantLogoutBtn) {
            applicantLogoutBtn.addEventListener('click', () => this.logoutApplicant());
        }

        // Track Application button
        const trackAppBtn = document.querySelector('.track-app-float');
        if (trackAppBtn) {
            trackAppBtn.addEventListener('click', () => {
                Modals.open('applicant-portal');
                // Check if already logged in
                if (this.auth.currentUser) {
                    this.currentUser = this.auth.currentUser;
                    this.showStatusSection();
                    this.loadMyApplications();
                }
            });
        }
    },

    async loginApplicant() {
        try {
            const provider = new firebase.auth.GoogleAuthProvider();
            const result = await this.auth.signInWithPopup(provider);
            
            this.currentUser = result.user;
            this.showStatusSection();
            this.loadMyApplications();
            this.showToast('Signed in successfully!', 'success');
            
        } catch (error) {
            console.error('Applicant login error:', error);
            if (error.code === 'auth/popup-blocked') {
                this.showToast('Popup blocked! Please allow popups.', 'error');
            } else if (error.code !== 'auth/popup-closed-by-user') {
                this.showToast('Login failed. Please try again.', 'error');
            }
        }
    },

    async logoutApplicant() {
        try {
            await this.auth.signOut();
            this.currentUser = null;
            this.showLoginSection();
            this.showToast('Logged out successfully', 'info');
        } catch (error) {
            console.error('Logout error:', error);
        }
    },

    showLoginSection() {
        const loginSection = document.getElementById('applicantLoginSection');
        const statusSection = document.getElementById('applicantStatusSection');
        
        if (loginSection) loginSection.style.display = 'block';
        if (statusSection) statusSection.style.display = 'none';
    },

    showStatusSection() {
        const loginSection = document.getElementById('applicantLoginSection');
        const statusSection = document.getElementById('applicantStatusSection');
        
        if (loginSection) loginSection.style.display = 'none';
        if (statusSection) statusSection.style.display = 'block';

        // Update user info
        if (this.currentUser) {
            const photo = document.getElementById('applicantUserPhoto');
            const name = document.getElementById('applicantUserName');
            
            if (photo) photo.src = this.currentUser.photoURL || '';
            if (name) name.textContent = this.currentUser.displayName || this.currentUser.email;
        }
    },

    async loadMyApplications() {
        if (!this.db || !this.currentUser) return;

        const container = document.getElementById('myApplicationsList');
        if (!container) return;

        // Show loading
        container.innerHTML = `
            <div class="loading-applications">
                <div class="loading-spinner"></div>
                <span>Loading your applications...</span>
            </div>
        `;

        try {
            // Search by email (case-insensitive)
            const snapshot = await this.db.collection('job_applications')
                .where('email', '==', this.currentUser.email)
                .orderBy('appliedAt', 'desc')
                .get();

            this.myApplications = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            this.renderMyApplications();
        } catch (error) {
            console.error('Error loading applications:', error);
            container.innerHTML = `
                <div class="no-applications-found">
                    <i class="fas fa-exclamation-circle"></i>
                    <h4>Error Loading Applications</h4>
                    <p>Please try again later.</p>
                </div>
            `;
        }
    },

    renderMyApplications() {
        const container = document.getElementById('myApplicationsList');
        if (!container) return;

        if (this.myApplications.length === 0) {
            container.innerHTML = `
                <div class="no-applications-found">
                    <i class="fas fa-folder-open"></i>
                    <h4>No Applications Found</h4>
                    <p>You haven't submitted any applications yet with this email.</p>
                    <button class="btn-primary magnetic" data-modal="careers" onclick="Modals.closeAll(); setTimeout(() => Modals.open('careers'), 300);">
                        <span class="btn-text">Apply Now</span>
                        <span class="btn-icon"><i class="fas fa-arrow-right"></i></span>
                    </button>
                </div>
            `;
            return;
        }

        container.innerHTML = this.myApplications.map(app => this.renderApplicationCard(app)).join('');
    },

    renderApplicationCard(app) {
        const statusSteps = ['pending', 'reviewing', 'shortlisted', 'interview', 'hired'];
        const currentStepIndex = statusSteps.indexOf(app.status);
        const isRejected = app.status === 'rejected';

        return `
            <div class="my-application-card">
                <div class="app-card-header">
                    <div class="app-position">
                        <h4>${app.position || 'Position Not Specified'}</h4>
                        <span>Applied on ${this.formatDate(app.appliedAt)}</span>
                    </div>
                    <span class="status-badge ${app.status}">${this.formatStatus(app.status)}</span>
                </div>

                <div class="status-timeline">
                    ${statusSteps.map((step, index) => `
                        <div class="timeline-step ${isRejected && index === currentStepIndex ? 'rejected' : ''} ${index < currentStepIndex ? 'completed' : ''} ${index === currentStepIndex && !isRejected ? 'current' : ''}">
                            <div class="step-icon">
                                ${isRejected && index === currentStepIndex ? '<i class="fas fa-times"></i>' : 
                                  index < currentStepIndex ? '<i class="fas fa-check"></i>' : 
                                  index === currentStepIndex ? '<i class="fas fa-circle"></i>' :
                                  '<i class="fas fa-circle"></i>'}
                            </div>
                            <span class="step-label">${this.formatStatus(step)}</span>
                        </div>
                    `).join('')}
                </div>

                <div class="app-card-details">
                    <div class="detail-box">
                        <label>Experience</label>
                        <span>${app.experienceLevel || 'N/A'}</span>
                    </div>
                    <div class="detail-box">
                        <label>Notice Period</label>
                        <span>${app.noticePeriod || 'N/A'}</span>
                    </div>
                    <div class="detail-box">
                        <label>Location</label>
                        <span>${app.location || 'N/A'}</span>
                    </div>
                </div>

                ${this.getStatusMessage(app.status)}
            </div>
        `;
    },

    getStatusMessage(status) {
        const messages = {
            pending: {
                icon: 'clock',
                text: 'Your application is pending review. We\'ll update you soon!'
            },
            reviewing: {
                icon: 'eye',
                text: 'Great news! Your application is being reviewed by our HR team.'
            },
            shortlisted: {
                icon: 'star',
                text: 'Congratulations! You\'ve been shortlisted. We\'ll contact you shortly.'
            },
            interview: {
                icon: 'calendar-check',
                text: 'Interview scheduled! Check your email for details.'
            },
            hired: {
                icon: 'trophy',
                text: 'Congratulations! Welcome to the LuxEre team! 🎉'
            },
            rejected: {
                icon: 'heart',
                text: 'Thank you for your interest. We\'ll keep your profile for future opportunities.'
            }
        };

        const msg = messages[status] || messages.pending;
        
        return `
            <div class="status-message ${status}">
                <i class="fas fa-${msg.icon}"></i>
                <p>${msg.text}</p>
            </div>
        `;
    },

    formatDate(dateString) {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        });
    },

    formatStatus(status) {
        const statusLabels = {
            pending: 'Pending',
            reviewing: 'Reviewing',
            shortlisted: 'Shortlisted',
            interview: 'Interview',
            hired: 'Hired',
            rejected: 'Rejected'
        };
        return statusLabels[status] || status;
    },

    showToast(message, type = 'info') {
        CareersForm.showToast(message, type);
    }
};

// Add toast animations to document
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    @keyframes toastSlide {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes toastSlideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100px); opacity: 0; }
    }
`;
document.head.appendChild(toastStyles);
