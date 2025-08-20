/**
 * Medical Pharmaceutical Website Animations
 * Advanced JavaScript for Malik Subhan Rauf's Professional Website
 * Dark Futuristic Theme with Medical Animations
 */

(function() {
    'use strict';

    // Animation Configuration
    const ANIMATION_CONFIG = {
        scrollThreshold: 0.1,
        animationDelay: 100,
        parallaxSpeed: 0.5,
        particleCount: 50,
        dnaSpeed: 2,
        moleculeSpeed: 1.5
    };

    // Utility Functions
    const Utils = {
        // Throttle function for performance
        throttle: function(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        // Debounce function for resize events
        debounce: function(func, wait, immediate) {
            let timeout;
            return function() {
                const context = this, args = arguments;
                const later = function() {
                    timeout = null;
                    if (!immediate) func.apply(context, args);
                };
                const callNow = immediate && !timeout;
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
                if (callNow) func.apply(context, args);
            };
        },

        // Check if element is in viewport
        isInViewport: function(element, threshold = 0.1) {
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight || document.documentElement.clientHeight;
            const windowWidth = window.innerWidth || document.documentElement.clientWidth;
            
            return (
                rect.top <= windowHeight * (1 - threshold) &&
                rect.bottom >= windowHeight * threshold &&
                rect.left <= windowWidth * (1 - threshold) &&
                rect.right >= windowWidth * threshold
            );
        },

        // Generate random number within range
        random: function(min, max) {
            return Math.random() * (max - min) + min;
        },

        // Create element with classes
        createElement: function(tag, classes = [], attributes = {}) {
            const element = document.createElement(tag);
            classes.forEach(cls => element.classList.add(cls));
            Object.keys(attributes).forEach(attr => {
                element.setAttribute(attr, attributes[attr]);
            });
            return element;
        }
    };

    // Navigation Animations
    const Navigation = {
        init: function() {
            this.setupStickyNav();
            this.setupSmoothScrolling();
            this.setupActiveNavLinks();
            this.setupMobileMenu();
        },

        setupStickyNav: function() {
            const navbar = document.querySelector('.medical-nav');
            if (!navbar) return;

            let lastScrollTop = 0;
            const scrollHandler = Utils.throttle(function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                if (scrollTop > 100) {
                    navbar.style.background = 'rgba(10, 10, 10, 0.98)';
                    navbar.style.backdropFilter = 'blur(15px)';
                    navbar.style.boxShadow = '0 2px 20px rgba(0, 212, 255, 0.3)';
                } else {
                    navbar.style.background = 'rgba(10, 10, 10, 0.95)';
                    navbar.style.backdropFilter = 'blur(10px)';
                    navbar.style.boxShadow = 'none';
                }

                // Hide/show navbar on scroll
                if (scrollTop > lastScrollTop && scrollTop > 300) {
                    navbar.style.transform = 'translateY(-100%)';
                } else {
                    navbar.style.transform = 'translateY(0)';
                }
                lastScrollTop = scrollTop;
            }, 16);

            window.addEventListener('scroll', scrollHandler);
        },

        setupSmoothScrolling: function() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        },

        setupActiveNavLinks: function() {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-link');

            if (sections.length === 0) return;

            const scrollHandler = Utils.throttle(function() {
                let current = '';
                const scrollPos = window.pageYOffset + 100;

                sections.forEach(section => {
                    const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
                    const sectionHeight = section.offsetHeight;

                    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            }, 16);

            window.addEventListener('scroll', scrollHandler);
        },

        setupMobileMenu: function() {
            const toggleButton = document.querySelector('.navbar-toggler');
            const navbarCollapse = document.querySelector('.navbar-collapse');

            if (!toggleButton || !navbarCollapse) return;

            toggleButton.addEventListener('click', function() {
                const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';
                
                if (isExpanded) {
                    navbarCollapse.style.animation = 'slideUp 0.3s ease-out forwards';
                } else {
                    navbarCollapse.style.animation = 'slideDown 0.3s ease-out forwards';
                }
            });

            // Close mobile menu when clicking on links
            navbarCollapse.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function() {
                    if (window.innerWidth < 992) {
                        toggleButton.click();
                    }
                });
            });
        }
    };

    // Advanced Background Animations
    const BackgroundAnimations = {
        init: function() {
            this.createDNAHelix();
            this.createFloatingMolecules();
            this.createNeuralNetwork();
            this.createParticleSystem();
            this.createHeartbeatPulse();
            this.createChemicalBonds();
        },

        createDNAHelix: function() {
            const dnaContainers = document.querySelectorAll('.dna-animation');
            
            dnaContainers.forEach(container => {
                // Create DNA strands
                for (let i = 0; i < 20; i++) {
                    const segment = Utils.createElement('div', ['dna-segment']);
                    segment.style.cssText = `
                        position: absolute;
                        width: 2px;
                        height: 20px;
                        background: linear-gradient(45deg, var(--primary-blue), var(--primary-green));
                        left: 50%;
                        top: ${i * 5}%;
                        transform-origin: center;
                        animation: dnaSegmentRotate ${8 + i * 0.1}s linear infinite;
                        animation-delay: ${i * 0.1}s;
                    `;
                    container.appendChild(segment);
                }

                // Add base pairs
                for (let i = 0; i < 15; i++) {
                    const basePair = Utils.createElement('div', ['dna-base-pair']);
                    basePair.style.cssText = `
                        position: absolute;
                        width: 30px;
                        height: 1px;
                        background: rgba(0, 255, 136, 0.6);
                        left: 50%;
                        top: ${i * 6.67}%;
                        transform: translateX(-50%);
                        animation: basePairGlow ${3 + i * 0.1}s ease-in-out infinite alternate;
                        animation-delay: ${i * 0.2}s;
                    `;
                    container.appendChild(basePair);
                }
            });

            // Add CSS animations
            this.addDynamicStyles(`
                @keyframes dnaSegmentRotate {
                    0% { transform: translateX(-50%) rotateY(0deg) rotateZ(0deg); }
                    100% { transform: translateX(-50%) rotateY(360deg) rotateZ(180deg); }
                }
                @keyframes basePairGlow {
                    0% { opacity: 0.3; transform: translateX(-50%) scale(1); }
                    100% { opacity: 1; transform: translateX(-50%) scale(1.1); }
                }
            `);
        },

        createFloatingMolecules: function() {
            const moleculeContainers = document.querySelectorAll('.floating-molecules, .molecular-animation, .molecular-grid');
            
            moleculeContainers.forEach(container => {
                const moleculeCount = Utils.random(8, 15);
                
                for (let i = 0; i < moleculeCount; i++) {
                    const molecule = Utils.createElement('div', ['floating-molecule']);
                    const size = Utils.random(10, 25);
                    const x = Utils.random(0, 100);
                    const y = Utils.random(0, 100);
                    const duration = Utils.random(8, 20);
                    const delay = Utils.random(0, 5);
                    
                    molecule.innerHTML = ['⚛', '🧬', '⚗', '🔬', '💊'][Math.floor(Math.random() * 5)];
                    molecule.style.cssText = `
                        position: absolute;
                        font-size: ${size}px;
                        left: ${x}%;
                        top: ${y}%;
                        color: var(--primary-${i % 2 === 0 ? 'blue' : 'green'});
                        animation: moleculeFloat ${duration}s ease-in-out infinite;
                        animation-delay: ${delay}s;
                        z-index: 1;
                        pointer-events: none;
                    `;
                    container.appendChild(molecule);
                }
            });

            this.addDynamicStyles(`
                @keyframes moleculeFloat {
                    0%, 100% { 
                        transform: translateY(0) rotate(0deg);
                        opacity: 0.6;
                    }
                    25% { 
                        transform: translateY(-30px) rotate(90deg);
                        opacity: 1;
                    }
                    50% { 
                        transform: translateY(-10px) rotate(180deg);
                        opacity: 0.8;
                    }
                    75% { 
                        transform: translateY(-40px) rotate(270deg);
                        opacity: 1;
                    }
                }
            `);
        },

        createNeuralNetwork: function() {
            const networkContainers = document.querySelectorAll('.neural-network, .network-nodes, .network-connections');
            
            networkContainers.forEach(container => {
                const canvas = Utils.createElement('canvas', ['neural-canvas']);
                canvas.width = container.offsetWidth || window.innerWidth;
                canvas.height = container.offsetHeight || window.innerHeight;
                canvas.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    opacity: 0.4;
                `;
                
                container.appendChild(canvas);
                this.animateNeuralNetwork(canvas);
            });
        },

        animateNeuralNetwork: function(canvas) {
            const ctx = canvas.getContext('2d');
            const nodes = [];
            const nodeCount = 15;
            
            // Create nodes
            for (let i = 0; i < nodeCount; i++) {
                nodes.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 3 + 1,
                    color: i % 2 === 0 ? '#00d4ff' : '#00ff88'
                });
            }

            const animate = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                // Update and draw nodes
                nodes.forEach((node, i) => {
                    node.x += node.vx;
                    node.y += node.vy;
                    
                    // Bounce off edges
                    if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
                    if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
                    
                    // Draw node
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
                    ctx.fillStyle = node.color;
                    ctx.fill();
                    
                    // Draw connections
                    nodes.slice(i + 1).forEach(otherNode => {
                        const dx = node.x - otherNode.x;
                        const dy = node.y - otherNode.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        
                        if (distance < 100) {
                            ctx.beginPath();
                            ctx.moveTo(node.x, node.y);
                            ctx.lineTo(otherNode.x, otherNode.y);
                            ctx.strokeStyle = `rgba(0, 212, 255, ${1 - distance / 100})`;
                            ctx.lineWidth = 1;
                            ctx.stroke();
                        }
                    });
                });
                
                requestAnimationFrame(animate);
            };
            
            animate();
        },

        createParticleSystem: function() {
            const particleContainers = document.querySelectorAll('.lab-particles, .glowing-particles, .chemical-symbols');
            
            particleContainers.forEach(container => {
                const particleCount = 30;
                
                for (let i = 0; i < particleCount; i++) {
                    const particle = Utils.createElement('div', ['medical-particle']);
                    const size = Utils.random(2, 6);
                    const x = Utils.random(0, 100);
                    const y = Utils.random(0, 100);
                    const duration = Utils.random(10, 25);
                    const delay = Utils.random(0, 8);
                    
                    particle.style.cssText = `
                        position: absolute;
                        width: ${size}px;
                        height: ${size}px;
                        left: ${x}%;
                        top: ${y}%;
                        background: radial-gradient(circle, var(--primary-${i % 3 === 0 ? 'blue' : i % 3 === 1 ? 'green' : 'accent-neon'}), transparent);
                        border-radius: 50%;
                        animation: particleDrift ${duration}s linear infinite;
                        animation-delay: ${delay}s;
                        opacity: 0.7;
                        pointer-events: none;
                    `;
                    container.appendChild(particle);
                }
            });

            this.addDynamicStyles(`
                @keyframes particleDrift {
                    0% { 
                        transform: translateY(0) scale(1);
                        opacity: 0;
                    }
                    10% { opacity: 0.7; }
                    90% { opacity: 0.7; }
                    100% { 
                        transform: translateY(-100vh) scale(0.5);
                        opacity: 0;
                    }
                }
            `);
        },

        createHeartbeatPulse: function() {
            const heartbeatContainers = document.querySelectorAll('.heartbeat-animation, .pulse-wave');
            
            heartbeatContainers.forEach(container => {
                const pulseLines = [];
                const lineCount = 5;
                
                for (let i = 0; i < lineCount; i++) {
                    const line = Utils.createElement('div', ['pulse-line']);
                    line.style.cssText = `
                        position: absolute;
                        top: 50%;
                        left: ${i * 20}%;
                        width: 15%;
                        height: 2px;
                        background: linear-gradient(90deg, transparent, var(--accent-neon), transparent);
                        transform: translateY(-50%) scaleY(1);
                        animation: heartbeatPulse ${2 + i * 0.1}s ease-in-out infinite;
                        animation-delay: ${i * 0.2}s;
                    `;
                    container.appendChild(line);
                    pulseLines.push(line);
                }
            });

            this.addDynamicStyles(`
                @keyframes heartbeatPulse {
                    0%, 60%, 100% { transform: translateY(-50%) scaleY(1); }
                    10% { transform: translateY(-50%) scaleY(3); }
                    20% { transform: translateY(-50%) scaleY(1); }
                    30% { transform: translateY(-50%) scaleY(2); }
                }
            `);
        },

        createChemicalBonds: function() {
            const bondContainers = document.querySelectorAll('.chemical-bonds, .chemical-lab-bg .chemical-symbols');
            
            bondContainers.forEach(container => {
                const bondCount = 12;
                
                for (let i = 0; i < bondCount; i++) {
                    const bond = Utils.createElement('div', ['chemical-bond']);
                    const angle = (360 / bondCount) * i;
                    const length = Utils.random(50, 150);
                    const x = 50 + Math.cos(angle * Math.PI / 180) * 30;
                    const y = 50 + Math.sin(angle * Math.PI / 180) * 30;
                    
                    bond.style.cssText = `
                        position: absolute;
                        left: ${x}%;
                        top: ${y}%;
                        width: ${length}px;
                        height: 1px;
                        background: linear-gradient(90deg, transparent, var(--primary-blue), transparent);
                        transform: rotate(${angle}deg);
                        transform-origin: left center;
                        animation: bondRotate ${15 + i}s linear infinite;
                        opacity: 0.3;
                    `;
                    container.appendChild(bond);
                }
            });

            this.addDynamicStyles(`
                @keyframes bondRotate {
                    0% { transform: rotate(0deg) scale(1); opacity: 0.3; }
                    50% { transform: rotate(180deg) scale(1.1); opacity: 0.6; }
                    100% { transform: rotate(360deg) scale(1); opacity: 0.3; }
                }
            `);
        },

        addDynamicStyles: function(css) {
            const style = document.createElement('style');
            style.textContent = css;
            document.head.appendChild(style);
        }
    };

    // Scroll-based Animations
    const ScrollAnimations = {
        init: function() {
            this.setupIntersectionObserver();
            this.setupParallaxEffects();
            this.setupCounterAnimations();
            this.setupProgressBars();
        },

        setupIntersectionObserver: function() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                        
                        // Trigger specific animations based on element type
                        this.triggerElementAnimation(entry.target);
                    }
                });
            }, observerOptions);

            // Observe elements with animation classes
            document.querySelectorAll('.fade-in-up, .stat-card, .service-card, .timeline-item, .skill-item').forEach(el => {
                observer.observe(el);
            });
        },

        triggerElementAnimation: function(element) {
            // Animate stat numbers
            if (element.classList.contains('stat-card')) {
                const numberElement = element.querySelector('.stat-number');
                if (numberElement) {
                    this.animateNumber(numberElement);
                }
            }

            // Animate service cards with stagger
            if (element.classList.contains('service-card')) {
                const cards = document.querySelectorAll('.service-card');
                const index = Array.from(cards).indexOf(element);
                element.style.animationDelay = `${index * 0.1}s`;
            }

            // Animate timeline items
            if (element.classList.contains('timeline-item')) {
                element.style.animation = 'timelineSlideIn 0.8s ease-out forwards';
            }
        },

        animateNumber: function(element) {
            const target = parseInt(element.textContent.replace(/\D/g, ''));
            const duration = 2000;
            const start = performance.now();
            const suffix = element.textContent.replace(/[\d]/g, '');

            const updateNumber = (currentTime) => {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                const current = Math.floor(target * this.easeOutQuart(progress));
                
                element.textContent = current + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                }
            };

            requestAnimationFrame(updateNumber);
        },

        easeOutQuart: function(t) {
            return 1 - (--t) * t * t * t;
        },

        setupParallaxEffects: function() {
            const parallaxElements = document.querySelectorAll('.dna-animation, .floating-molecules, .neural-network');
            
            const scrollHandler = Utils.throttle(() => {
                const scrollTop = window.pageYOffset;
                
                parallaxElements.forEach((element, index) => {
                    const speed = (index + 1) * 0.1;
                    const transform = `translateY(${scrollTop * speed}px)`;
                    element.style.transform = transform;
                });
            }, 16);

            window.addEventListener('scroll', scrollHandler);
        },

        setupCounterAnimations: function() {
            // Already handled in animateNumber method
        },

        setupProgressBars: function() {
            const progressBars = document.querySelectorAll('.progress-bar');
            
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width') || '100';
                bar.style.width = '0%';
                
                setTimeout(() => {
                    bar.style.transition = 'width 2s ease-out';
                    bar.style.width = width + '%';
                }, 100);
            });
        }
    };

    // Form Enhancements
    const FormEnhancements = {
        init: function() {
            this.setupFormValidation();
            this.setupSubmissionHandling();
            this.setupInputAnimations();
        },

        setupFormValidation: function() {
            const forms = document.querySelectorAll('.medical-form');
            
            forms.forEach(form => {
                const inputs = form.querySelectorAll('.medical-input, .medical-textarea');
                
                inputs.forEach(input => {
                    input.addEventListener('input', (e) => this.validateInput(e.target));
                    input.addEventListener('blur', (e) => this.validateInput(e.target));
                    input.addEventListener('focus', (e) => this.addFocusEffect(e.target));
                });
            });
        },

        validateInput: function(input) {
            const value = input.value.trim();
            const isValid = this.checkInputValidity(input, value);
            
            this.updateInputState(input, isValid);
            return isValid;
        },

        checkInputValidity: function(input, value) {
            const type = input.type || input.tagName.toLowerCase();
            
            switch (type) {
                case 'email':
                    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                case 'tel':
                    return /^[\+]?[1-9][\d]{0,15}$/.test(value.replace(/\s/g, ''));
                case 'textarea':
                    return value.length >= 10;
                default:
                    return value.length >= 2;
            }
        },

        updateInputState: function(input, isValid) {
            const container = input.closest('.form-floating');
            const glow = container?.querySelector('.input-glow');
            
            if (isValid) {
                input.classList.remove('is-invalid');
                input.classList.add('is-valid');
                if (glow) {
                    glow.style.boxShadow = '0 0 15px rgba(0, 255, 136, 0.3)';
                }
            } else {
                input.classList.remove('is-valid');
                input.classList.add('is-invalid');
                if (glow) {
                    glow.style.boxShadow = '0 0 15px rgba(255, 0, 128, 0.3)';
                }
            }
        },

        addFocusEffect: function(input) {
            const container = input.closest('.form-floating');
            const glow = container?.querySelector('.input-glow');
            
            if (glow) {
                glow.style.transition = 'all 0.3s ease';
                glow.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.4)';
            }
        },

        setupSubmissionHandling: function() {
            const forms = document.querySelectorAll('.medical-form');
            
            forms.forEach(form => {
                form.addEventListener('submit', (e) => {
                    this.handleFormSubmission(e, form);
                });
            });
        },

        handleFormSubmission: function(e, form) {
            const submitBtn = form.querySelector('.submit-btn');
            const btnText = submitBtn?.querySelector('.btn-text');
            const btnLoader = submitBtn?.querySelector('.btn-loader');
            
            // Show loading state
            if (submitBtn && btnText && btnLoader) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
                
                // Create success animation after form submission
                setTimeout(() => {
                    this.showSuccessAnimation(form);
                }, 1000);
            }
        },

        showSuccessAnimation: function(form) {
            // Create success particles
            const successOverlay = Utils.createElement('div', ['success-overlay']);
            successOverlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease-out;
            `;

            const successIcon = Utils.createElement('div', ['success-icon']);
            successIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
            successIcon.style.cssText = `
                font-size: 5rem;
                color: var(--primary-green);
                text-shadow: 0 0 30px var(--primary-green);
                animation: successBounce 0.6s ease-out;
            `;

            successOverlay.appendChild(successIcon);
            document.body.appendChild(successOverlay);

            // Create particles around success icon
            for (let i = 0; i < 20; i++) {
                const particle = Utils.createElement('div', ['success-particle']);
                const angle = (360 / 20) * i;
                const distance = 100;
                const x = Math.cos(angle * Math.PI / 180) * distance;
                const y = Math.sin(angle * Math.PI / 180) * distance;
                
                particle.style.cssText = `
                    position: absolute;
                    width: 6px;
                    height: 6px;
                    background: var(--primary-green);
                    border-radius: 50%;
                    animation: particleExplode 1s ease-out forwards;
                    animation-delay: ${i * 0.05}s;
                `;
                
                successIcon.appendChild(particle);
            }

            // Add success animation styles
            this.addSuccessAnimationStyles();

            // Remove overlay after animation
            setTimeout(() => {
                successOverlay.remove();
            }, 3000);
        },

        addSuccessAnimationStyles: function() {
            const styles = `
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes successBounce {
                    0% { transform: scale(0) rotate(-180deg); }
                    50% { transform: scale(1.2) rotate(0deg); }
                    100% { transform: scale(1) rotate(0deg); }
                }
                @keyframes particleExplode {
                    0% { 
                        transform: translate(0, 0) scale(1);
                        opacity: 1;
                    }
                    100% { 
                        transform: translate(${Utils.random(-200, 200)}px, ${Utils.random(-200, 200)}px) scale(0);
                        opacity: 0;
                    }
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        },

        setupInputAnimations: function() {
            const inputs = document.querySelectorAll('.medical-input, .medical-textarea');
            
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.classList.add('focused');
                });
                
                input.addEventListener('blur', function() {
                    if (!this.value) {
                        this.parentElement.classList.remove('focused');
                    }
                });
            });
        }
    };

    // Interactive Elements
    const InteractiveElements = {
        init: function() {
            this.setupHoverEffects();
            this.setupClickEffects();
            this.setupServiceCardAnimations();
            this.setupTimelineInteractions();
        },

        setupHoverEffects: function() {
            // Enhanced button hover effects
            document.querySelectorAll('.medical-btn').forEach(btn => {
                btn.addEventListener('mouseenter', function() {
                    this.style.animation = 'buttonHoverIn 0.3s ease-out forwards';
                });
                
                btn.addEventListener('mouseleave', function() {
                    this.style.animation = 'buttonHoverOut 0.3s ease-out forwards';
                });
            });

            // Card hover effects
            document.querySelectorAll('.stat-card, .service-card, .contact-info-card').forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-15px) scale(1.02)';
                    this.style.transition = 'all 0.3s ease';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                });
            });

            this.addHoverAnimationStyles();
        },

        addHoverAnimationStyles: function() {
            const styles = `
                @keyframes buttonHoverIn {
                    0% { transform: translateY(0) scale(1); }
                    100% { transform: translateY(-3px) scale(1.05); }
                }
                @keyframes buttonHoverOut {
                    0% { transform: translateY(-3px) scale(1.05); }
                    100% { transform: translateY(0) scale(1); }
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        },

        setupClickEffects: function() {
            document.querySelectorAll('.medical-btn').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    const ripple = Utils.createElement('span', ['ripple-effect']);
                    const rect = this.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;
                    
                    ripple.style.cssText = `
                        position: absolute;
                        width: ${size}px;
                        height: ${size}px;
                        left: ${x}px;
                        top: ${y}px;
                        background: radial-gradient(circle, rgba(255,255,255,0.3), transparent);
                        border-radius: 50%;
                        transform: scale(0);
                        animation: rippleEffect 0.6s ease-out;
                        pointer-events: none;
                    `;
                    
                    this.style.position = 'relative';
                    this.style.overflow = 'hidden';
                    this.appendChild(ripple);
                    
                    setTimeout(() => ripple.remove(), 600);
                });
            });

            // Add ripple animation
            const rippleStyles = `
                @keyframes rippleEffect {
                    0% { transform: scale(0); opacity: 1; }
                    100% { transform: scale(2); opacity: 0; }
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.textContent = rippleStyles;
            document.head.appendChild(styleSheet);
        },

        setupServiceCardAnimations: function() {
            const serviceCards = document.querySelectorAll('.service-card');
            
            serviceCards.forEach((card, index) => {
                card.addEventListener('mouseenter', function() {
                    // Activate hover animations specific to each service
                    const hoverEffect = this.querySelector('.service-hover-effect');
                    if (hoverEffect) {
                        hoverEffect.style.opacity = '1';
                    }
                    
                    // Add glow effect to icon
                    const icon = this.querySelector('.service-icon');
                    if (icon) {
                        icon.style.animation = 'iconGlowIntense 2s ease-in-out infinite';
                    }
                });
                
                card.addEventListener('mouseleave', function() {
                    const hoverEffect = this.querySelector('.service-hover-effect');
                    if (hoverEffect) {
                        hoverEffect.style.opacity = '0';
                    }
                    
                    const icon = this.querySelector('.service-icon');
                    if (icon) {
                        icon.style.animation = 'iconRotate 8s linear infinite';
                    }
                });
            });

            const iconGlowStyles = `
                @keyframes iconGlowIntense {
                    0%, 100% { 
                        transform: rotate(0deg) scale(1);
                        box-shadow: 0 0 20px var(--primary-blue);
                    }
                    50% { 
                        transform: rotate(180deg) scale(1.1);
                        box-shadow: 0 0 40px var(--primary-green);
                    }
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.textContent = iconGlowStyles;
            document.head.appendChild(styleSheet);
        },

        setupTimelineInteractions: function() {
            const timelineItems = document.querySelectorAll('.timeline-item');
            
            timelineItems.forEach((item, index) => {
                item.addEventListener('click', function() {
                    // Expand timeline item
                    this.classList.toggle('expanded');
                    
                    // Add expansion animation
                    if (this.classList.contains('expanded')) {
                        this.style.transform = 'scale(1.05)';
                        this.style.zIndex = '10';
                    } else {
                        this.style.transform = 'scale(1)';
                        this.style.zIndex = '1';
                    }
                });
            });
        }
    };

    // Mobile Optimizations
    const MobileOptimizations = {
        init: function() {
            this.setupTouchEvents();
            this.setupViewportAdjustments();
            this.setupPerformanceOptimizations();
        },

        setupTouchEvents: function() {
            // Improve touch responsiveness
            document.querySelectorAll('.medical-btn, .service-card, .stat-card').forEach(element => {
                element.addEventListener('touchstart', function() {
                    this.classList.add('touch-active');
                }, { passive: true });
                
                element.addEventListener('touchend', function() {
                    setTimeout(() => {
                        this.classList.remove('touch-active');
                    }, 150);
                }, { passive: true });
            });

            // Add touch styles
            const touchStyles = `
                .touch-active {
                    transform: scale(0.98) !important;
                    transition: transform 0.1s ease !important;
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.textContent = touchStyles;
            document.head.appendChild(styleSheet);
        },

        setupViewportAdjustments: function() {
            const adjustLayout = Utils.debounce(() => {
                const vh = window.innerHeight * 0.01;
                document.documentElement.style.setProperty('--vh', `${vh}px`);
                
                // Adjust hero section height for mobile
                const heroSections = document.querySelectorAll('.hero-section');
                heroSections.forEach(section => {
                    if (window.innerWidth <= 768) {
                        section.style.minHeight = `calc(var(--vh, 1vh) * 100)`;
                    }
                });
                
                // Update canvas sizes for neural networks
                const canvases = document.querySelectorAll('.neural-canvas');
                canvases.forEach(canvas => {
                    const container = canvas.parentElement;
                    canvas.width = container.offsetWidth;
                    canvas.height = container.offsetHeight;
                });
            }, 250);

            window.addEventListener('resize', adjustLayout);
            window.addEventListener('orientationchange', adjustLayout);
            adjustLayout(); // Initial call
        },

        setupPerformanceOptimizations: function() {
            // Reduce animations on low-powered devices
            if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
                document.documentElement.classList.add('reduced-motion');
            }

            // Pause animations when tab is not visible
            document.addEventListener('visibilitychange', function() {
                const animatedElements = document.querySelectorAll('*[style*="animation"]');
                
                if (document.hidden) {
                    animatedElements.forEach(el => {
                        el.style.animationPlayState = 'paused';
                    });
                } else {
                    animatedElements.forEach(el => {
                        el.style.animationPlayState = 'running';
                    });
                }
            });
        }
    };

    // Performance Monitor
    const PerformanceMonitor = {
        init: function() {
            this.monitorFrameRate();
            this.optimizeAnimations();
        },

        monitorFrameRate: function() {
            let lastTime = performance.now();
            let frameCount = 0;
            let fps = 60;

            const measureFPS = (currentTime) => {
                frameCount++;
                
                if (currentTime - lastTime >= 1000) {
                    fps = Math.round(frameCount * 1000 / (currentTime - lastTime));
                    frameCount = 0;
                    lastTime = currentTime;
                    
                    // Adjust animation quality based on FPS
                    if (fps < 30) {
                        document.documentElement.classList.add('low-performance');
                    } else {
                        document.documentElement.classList.remove('low-performance');
                    }
                }
                
                requestAnimationFrame(measureFPS);
            };

            requestAnimationFrame(measureFPS);
        },

        optimizeAnimations: function() {
            // Add CSS for low performance mode
            const optimizationStyles = `
                .low-performance .dna-animation,
                .low-performance .floating-molecules,
                .low-performance .neural-network {
                    animation-duration: 20s !important;
                }
                
                .low-performance .medical-particle {
                    display: none;
                }
                
                .reduced-motion * {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.textContent = optimizationStyles;
            document.head.appendChild(styleSheet);
        }
    };

    // Initialization
    const init = () => {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Initialize all modules
        Navigation.init();
        BackgroundAnimations.init();
        ScrollAnimations.init();
        FormEnhancements.init();
        InteractiveElements.init();
        MobileOptimizations.init();
        PerformanceMonitor.init();

        // Add global animation classes
        document.body.classList.add('animations-loaded');
        
        console.log('🧬 Medical Pharmaceutical Website Animations Loaded Successfully');
    };

    // Start initialization
    init();

    // Export for potential external use
    window.MedicalAnimations = {
        Navigation,
        BackgroundAnimations,
        ScrollAnimations,
        FormEnhancements,
        InteractiveElements,
        MobileOptimizations,
        PerformanceMonitor,
        Utils
    };

})();

