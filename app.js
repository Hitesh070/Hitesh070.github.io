/* ==========================================================================
   HITESH V S PORTFOLIO — CINEMATIC ENGINE & INTERACTIVE SCHEMATICS (VANILLA JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initConstellationBackgroundCanvas();
    initTypingEffect();
    initNavbarAndScroll();
    initScrollRevealEngine();
    init3DMagneticTiltCards();
    initProjectFiltersAndModals();
    initContactFormAndCopy();
    initTelemetryTracker();
});

/* ==========================================================================
   1. ETHEREAL CONSTELLATION & DYNAMIC AMBIENT NEBULA BACKGROUND CANVAS
   ========================================================================== */
function initConstellationBackgroundCanvas() {
    const canvas = document.getElementById('ambient-mesh-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width, height;
    let time = 0;
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        mouse.x = mouse.targetX = width / 2;
        mouse.y = mouse.targetY = height / 2;
        createParticles();
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
        mouse.targetX = e.clientX;
        mouse.targetY = e.clientY;
    });

    class ConstellationParticle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
            this.color = Math.random() > 0.5 ? 'rgba(59, 130, 246, ' : 'rgba(255, 42, 95, ';
            this.alpha = Math.random() * 0.4 + 0.15;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.alpha + ')';
            ctx.fill();
        }
    }

    function createParticles() {
        particles = [];
        const count = Math.min(Math.floor((width * height) / 18000), 65);
        for (let i = 0; i < count; i++) {
            particles.push(new ConstellationParticle());
        }
    }

    const blobs = [
        { xRatio: 0.2, yRatio: 0.35, radius: 380, color: 'rgba(59, 130, 246, 0.08)', speedX: 0.0004, speedY: 0.0003 },
        { xRatio: 0.8, yRatio: 0.45, radius: 420, color: 'rgba(255, 42, 95, 0.07)', speedX: 0.0003, speedY: 0.0005 },
        { xRatio: 0.5, yRatio: 0.75, radius: 340, color: 'rgba(59, 130, 246, 0.06)', speedX: 0.0005, speedY: 0.0004 }
    ];

    function animate() {
        time += 0.015;
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        ctx.clearRect(0, 0, width, height);

        blobs.forEach((blob, i) => {
            const bx = (blob.xRatio + Math.sin(time * 0.5 + i) * 0.12) * width + (mouse.x - width / 2) * 0.03;
            const by = (blob.yRatio + Math.cos(time * 0.4 + i) * 0.12) * height + (mouse.y - height / 2) * 0.03;

            const grad = ctx.createRadialGradient(bx, by, 0, bx, by, blob.radius);
            grad.addColorStop(0, blob.color);
            grad.addColorStop(1, 'rgba(3, 3, 3, 0)');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(bx, by, blob.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    const lineAlpha = (1 - dist / 130) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }

            const mouseDx = particles[i].x - mouse.x;
            const mouseDy = particles[i].y - mouse.y;
            const mouseDist = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);

            if (mouseDist < 160) {
                const lineAlpha = (1 - mouseDist / 160) * 0.35;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.strokeStyle = `rgba(59, 130, 246, ${lineAlpha})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }

        requestAnimationFrame(animate);
    }

    resize();
    animate();
}

/* ==========================================================================
   2. TYPING EFFECT ENGINE FOR HERO ROLES
   ========================================================================== */
function initTypingEffect() {
    const outputElement = document.getElementById('typed-output');
    if (!outputElement) return;

    const roles = [
        "EEE Engineering Undergraduate",
        "Embedded Systems & Robotics Specialist",
        "Digital VLSI & Logic Designer",
        "Power Electronics & Control Engineer",
        "Carnatic Music Practitioner & Media Creator"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 70;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            outputElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 35;
        } else {
            outputElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 70;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/* ==========================================================================
   3. NAVBAR & SMOOTH SCROLL TRACKING
   ========================================================================== */
function initNavbarAndScroll() {
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-item');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        const sections = document.querySelectorAll('section[id]');
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('mobile-open');
            });
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            if (window.lenisInstance) {
                window.lenisInstance.scrollTo(0, {
                    duration: 1.6,
                    easing: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
                });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }
}

/* ==========================================================================
   4. ADVANCED SCROLL REVEAL & LENIS SMOOTH MOMENTUM ENGINE
   ========================================================================== */
function initScrollRevealEngine() {
    // 1. Initialize Lenis Smooth Scrolling (if available)
    let lenis = null;
    const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    if (typeof Lenis !== 'undefined') {
        lenis = new Lenis({
            duration: 1.25,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 0.95,
            touchMultiplier: 1.5,
        });
        window.lenisInstance = lenis;

        // Smoothly handle all internal anchor navigation links with cinematic ease
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (targetId && targetId !== '#' && targetId.length > 1) {
                    const targetEl = document.querySelector(targetId);
                    if (targetEl) {
                        e.preventDefault();
                        const startY = window.scrollY || window.pageYOffset;
                        const targetY = targetEl.getBoundingClientRect().top + startY - 75;
                        const distance = Math.abs(targetY - startY);
                        // Gentle, cinematic duration calculated dynamically based on distance (1.3s to 1.85s)
                        const duration = Math.min(1.85, Math.max(1.3, 1.1 + (distance / 4500) * 0.75));

                        lenis.scrollTo(targetEl, {
                            offset: -75,
                            duration: duration,
                            easing: easeInOutCubic
                        });
                    }
                }
            });
        });

        const backToTopBtn = document.getElementById('back-to-top');
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                lenis.scrollTo(0, {
                    duration: 1.6,
                    easing: easeInOutCubic
                });
            });
        }
    } else {
        // Fallback smooth scroll navigation when Lenis is not loaded
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (targetId && targetId !== '#' && targetId.length > 1) {
                    const targetEl = document.querySelector(targetId);
                    if (targetEl) {
                        e.preventDefault();
                        const targetY = targetEl.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - 75;
                        smoothScrollFallback(targetY, 1500, easeInOutCubic);
                    }
                }
            });
        });
    }

    // 2. Check GSAP and ScrollTrigger availability
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        initIntersectionObserverFallback();
        return;
    }

    document.body.classList.add('gsap-active');
    gsap.registerPlugin(ScrollTrigger);

    // Synchronize Lenis scroll position with GSAP ScrollTrigger
    if (lenis) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    }

    // A. HERO SECTION ENTRANCE (Plays on initial page load)
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        const heroTl = gsap.timeline({ delay: 0.1 });

        const greetingTag = heroSection.querySelector('.hero-greeting-tag');
        const nameHeading = heroSection.querySelector('.hero-name-heading');
        const divider = heroSection.querySelector('.hero-line-divider');
        const bio = heroSection.querySelector('.hero-bio-lead');
        const actionBtns = heroSection.querySelectorAll('.hero-action-row a');
        const socialPills = heroSection.querySelectorAll('.hero-social-row .hero-social-pill');
        const portrait = heroSection.querySelector('.portrait-card');

        if (greetingTag) heroTl.from(greetingTag, { y: -16, opacity: 0, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' });
        if (nameHeading) heroTl.from(nameHeading, { y: 30, opacity: 0, filter: 'blur(6px)', duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity,filter' }, '-=0.3');
        if (divider) heroTl.from(divider, { scaleX: 0, transformOrigin: 'left center', duration: 0.55, ease: 'power2.out', clearProps: 'transform' }, '-=0.45');
        if (bio) heroTl.from(bio, { y: 18, opacity: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.4');
        if (actionBtns.length) {
            heroTl.fromTo(actionBtns,
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' },
                '-=0.35'
            );
        }
        if (socialPills.length) {
            heroTl.fromTo(socialPills,
                { y: 14, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' },
                '-=0.3'
            );
        }
        if (portrait) heroTl.from(portrait, { x: 40, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity' }, '-=0.75');
    }

    // B. ABOUT ME SECTION (#about) — Refined Multistage Animation
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        const aboutSidebar = aboutSection.querySelector('.editorial-sidebar');
        const aboutBody = aboutSection.querySelector('.editorial-body');

        if (aboutSidebar) {
            const sideTag = aboutSidebar.querySelector('.uppercase-tag');
            const sideHeading = aboutSidebar.querySelector('.editorial-heading');
            const sideLine = aboutSidebar.querySelector('.sidebar-accent-line');

            const sideTl = gsap.timeline({
                scrollTrigger: {
                    trigger: aboutSidebar,
                    start: 'top 92%',
                    once: true
                }
            });

            if (sideTag) sideTl.from(sideTag, { y: 15, opacity: 0, letterSpacing: '0.04em', duration: 0.55, ease: 'power2.out', clearProps: 'all' });
            if (sideHeading) sideTl.from(sideHeading, { y: 30, opacity: 0, filter: 'blur(6px)', duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity,filter' }, '-=0.3');
            if (sideLine) sideTl.from(sideLine, { scaleY: 0, transformOrigin: 'top center', duration: 0.7, ease: 'power2.out', clearProps: 'transform' }, '-=0.45');
        }

        if (aboutBody) {
            const lead = aboutBody.querySelector('.lead-paragraph');
            const bodyParas = aboutBody.querySelectorAll('.body-paragraph');
            const statUnits = aboutBody.querySelectorAll('.stat-unit');

            const bodyTl = gsap.timeline({
                scrollTrigger: {
                    trigger: aboutBody,
                    start: 'top 92%',
                    once: true
                }
            });

            if (lead) bodyTl.from(lead, { y: 24, opacity: 0, filter: 'blur(5px)', duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity,filter' });
            if (bodyParas.length) {
                bodyTl.from(bodyParas, {
                    y: 20,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: 'power2.out',
                    clearProps: 'transform,opacity'
                }, '-=0.4');
            }

            if (statUnits.length) {
                bodyTl.from(statUnits, {
                    y: 25,
                    opacity: 0,
                    scale: 0.95,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: 'back.out(1.2)',
                    clearProps: 'transform,opacity',
                    onComplete: animateAboutStats
                }, '-=0.3');
            }
        }
    }

    // Number Counter Animation for About Stats
    function animateAboutStats() {
        const counters = document.querySelectorAll('#about .stat-value[data-count]');
        counters.forEach(el => {
            const target = parseInt(el.getAttribute('data-count'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            const prefix = el.getAttribute('data-prefix') || '';
            const startVal = target > 100 ? target - 20 : 0;
            const obj = { val: startVal };

            gsap.to(obj, {
                val: target,
                duration: 1.6,
                ease: 'power2.out',
                onUpdate: () => {
                    el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
                }
            });
        });
    }

    // C. SECTION TITLE BLOCKS (Universal across all sections)
    const titleBlocks = document.querySelectorAll('.section-title-block');
    titleBlocks.forEach(block => {
        const tag = block.querySelector('.uppercase-tag');
        const title = block.querySelector('.section-title-text');
        const sub = block.querySelector('.section-title-sub');

        const blockTl = gsap.timeline({
            scrollTrigger: {
                trigger: block,
                start: 'top 95%',
                once: true
            }
        });

        if (tag) blockTl.from(tag, { y: 14, opacity: 0, duration: 0.5, ease: 'power2.out', clearProps: 'transform,opacity' });
        if (title) blockTl.from(title, { y: 26, opacity: 0, filter: 'blur(6px)', duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity,filter' }, '-=0.3');
        if (sub) blockTl.from(sub, { y: 16, opacity: 0, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.35');
    });

    // D. HARDWARE SPECIALIZATIONS / CAPABILITIES CARDS
    const capCards = document.querySelectorAll('#capabilities .capability-card');
    if (capCards.length) {
        gsap.from(capCards, {
            y: 40,
            opacity: 0,
            scale: 0.97,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#capabilities .capabilities-grid',
                start: 'top 92%',
                once: true
            }
        });
    }

    // E. EXPERIENCE CARDS
    const expCards = document.querySelectorAll('#experience .experience-card');
    if (expCards.length) {
        gsap.from(expCards, {
            y: 40,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#experience .experience-grid',
                start: 'top 92%',
                once: true
            }
        });
    }

    // F. EXTRACURRICULARS / HOBBY CARDS
    const hobbyCards = document.querySelectorAll('#hobbies .hobby-card');
    if (hobbyCards.length) {
        gsap.from(hobbyCards, {
            y: 36,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#hobbies .hobbies-grid',
                start: 'top 92%',
                once: true
            }
        });
    }

    // G. PROJECTS SECTION (#projects)
    const filterPills = document.querySelectorAll('#projects .proj-filter-pill');
    if (filterPills.length) {
        gsap.fromTo(filterPills,
            { y: 16, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.05,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: '#projects .filter-pill-container',
                    start: 'top 95%',
                    once: true
                }
            }
        );
    }

    const projectCards = document.querySelectorAll('#projects .project-editorial-card');
    if (projectCards.length) {
        gsap.from(projectCards, {
            y: 45,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#projects .projects-list-grid',
                start: 'top 92%',
                once: true
            }
        });
    }

    // H. RESEARCH & PATENTS CARDS (#research)
    const researchCards = document.querySelectorAll('#research .project-editorial-card');
    if (researchCards.length) {
        gsap.from(researchCards, {
            y: 40,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#research .projects-list-grid',
                start: 'top 92%',
                once: true
            }
        });
    }

    // I. ACADEMICS TIMELINE (#academics)
    const timelineRows = document.querySelectorAll('#academics .timeline-row');
    if (timelineRows.length) {
        gsap.from(timelineRows, {
            y: 36,
            opacity: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#academics .timeline-container',
                start: 'top 92%',
                once: true
            }
        });
    }

    // J. CONTACT SECTION (#contact)
    const contactDirect = document.querySelector('#contact .contact-direct-info');
    const contactForm = document.querySelector('#contact .minimal-contact-form');
    if (contactDirect && contactForm) {
        gsap.from(contactDirect, {
            x: -36,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#contact .contact-editorial-layout',
                start: 'top 95%',
                once: true
            }
        });
        gsap.from(contactForm, {
            x: 36,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#contact .contact-editorial-layout',
                start: 'top 95%',
                once: true
            }
        });
    }

    // Refresh ScrollTrigger after fonts/layout settle and on resize
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    setTimeout(() => ScrollTrigger.refresh(), 300);

    window.addEventListener('resize', () => {
        ScrollTrigger.refresh();
    });
}

// Fallback when GSAP/ScrollTrigger is not available
function initIntersectionObserverFallback() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });

    revealElements.forEach(el => observer.observe(el));
}

// Fallback smooth scroll animation using requestAnimationFrame and easeInOutCubic
function smoothScrollFallback(targetY, duration = 1500, easingFn = null) {
    const startY = window.scrollY || window.pageYOffset;
    const distance = targetY - startY;
    let startTime = null;

    function step(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = easingFn ? easingFn(progress) : (progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2);
        window.scrollTo(0, startY + distance * ease);
        if (elapsed < duration) {
            window.requestAnimationFrame(step);
        }
    }
    window.requestAnimationFrame(step);
}

/* ==========================================================================
   5. 3D MAGNETIC TILT CARDS
   ========================================================================== */
function init3DMagneticTiltCards() {
    const magneticCards = document.querySelectorAll('.magnetic-card:not(.project-editorial-card)');
    const isMobile = window.innerWidth <= 768;

    if (isMobile) return;

    magneticCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
}

/* ==========================================================================
   6. PROJECT MODALS & INTERACTIVE SCHEMATIC DIAGRAMS MAP
   ========================================================================== */
const projectDetailsMap = {
    alps: {
        title: "ALPS — Autonomous Aquatic Waste Skimmer USV",
        subtitle: "Unmanned Surface Vehicle for AI River Cleaning & Waste Mapping",
        diagramImg: "assets/alps_diagram.png",
        category: "Embedded & Robotics",
        img: "assets/project1.jpg",
        description: "An autonomous Unmanned Surface Vehicle (USV) engineered for river water surface cleaning, featuring real-time AI trash mapping, Raspberry Pi ML vision, and an extendable robotic collector arm.",
        highlights: [
            "Raspberry Pi 4 vision pipeline running real-time aquatic trash classifier model.",
            "Autonomous path navigation using GPS module and digital compass guidance.",
            "Motor driver PWM bridge controlling dual propulsion thrusters and conveyor arm.",
            "Ongoing Indian Patent Application for novel waste mapping & collection mechanism."
        ],
        stack: ["Python", "Embedded C", "Raspberry Pi", "OpenCV", "Robotic Actuator", "Patent Pending"],
        repoUrl: "https://github.com/Hitesh070"
    },
    approx_adder: {
        title: "Approximate Arithmetic Adder for Edge Computing",
        subtitle: "Energy-Efficient VLSI Hardware Architecture for Edge AI",
        diagramImg: "assets/approx_adder_diagram.png",
        category: "VLSI & Digital",
        img: "assets/project2.jpg",
        description: "Digital VLSI research and hardware implementation of approximate arithmetic adders tailored for energy-efficient image processing and edge computing accelerators.",
        highlights: [
            "Verilog HDL design of low-latency approximate adder cells with reduced logic gate counts.",
            "Waveform simulation and functional verification using ModelSim.",
            "PSNR and image quality degradation trade-off evaluation in Python and MATLAB.",
            "Featured in research paper under publication in The Journal of Supercomputing (Springer Nature)."
        ],
        stack: ["Verilog HDL", "ModelSim", "Python", "MATLAB", "Springer Nature", "Edge AI"],
        repoUrl: "https://github.com/Hitesh070"
    },
    buck_converter: {
        title: "Cascade Dual-Loop Control of Buck Converter",
        subtitle: "High-Performance Power Electronics Closed-Loop Regulation",
        diagramImg: "assets/buck_converter_diagram.png",
        category: "Power & Control",
        img: "assets/project3.jpg",
        description: "Closed-loop design of a DC-DC Buck Converter using dual-loop cascade control (inner current loop, outer voltage loop) to achieve rapid dynamic load response and tight output voltage regulation.",
        highlights: [
            "Inner current control loop for instantaneous inductor current regulation.",
            "Outer voltage control loop with PI/PID tuning for zero steady-state error.",
            "Circuit transient analysis and Bode plot stability verification in LTspice.",
            "Simulink block model and firmware logic prototype in Embedded C."
        ],
        stack: ["MATLAB", "Simulink", "LTspice", "Embedded C", "Control Engineering", "Power Electronics"],
        repoUrl: "https://github.com/Hitesh070"
    },
    irrigation: {
        title: "Analog Automatic Irrigation Controller",
        subtitle: "Microcontroller-Free Precision Hysteresis Circuit",
        diagramImg: "assets/irrigation_diagram.png",
        category: "Embedded & Circuits",
        img: "assets/project4.jpg",
        description: "A robust, low-cost analog feedback circuit designed for automated soil moisture sensing and pump actuation without needing microcontrollers.",
        highlights: [
            "Op-amp window comparator circuit with adjustable hysteresis threshold points.",
            "Soil moisture sensor signal conditioning and noise suppression filter.",
            "Relay driver stage for AC/DC irrigation pump control.",
            "LTspice circuit transient simulations and mathematical component tolerance sizing."
        ],
        stack: ["LTspice", "Analog Circuit Design", "MATLAB", "Simulink", "Sensor Conditioning"],
        repoUrl: "https://github.com/Hitesh070"
    },
    thermal_runaway: {
        title: "Thermal Runaway Prediction in Lithium-Ion Batteries",
        subtitle: "Early Detection ML Framework for EV Battery Safety",
        diagramImg: "assets/thermal_runaway_diagram.png",
        category: "Software & AI",
        img: "assets/project5.jpg",
        description: "Research and predictive modeling pipeline to forecast thermal runaway hazards in Lithium-Ion battery packs used in Electric Vehicles.",
        highlights: [
            "Thermal mathematical modeling simulating battery temperature spike dynamics.",
            "Machine learning feature extraction from voltage, current, and temperature sensor series.",
            "Literature benchmark analysis and thermal run-away hazard indicator metrics."
        ],
        stack: ["Python", "MATLAB", "Machine Learning", "Thermal Physics", "Data Analytics"],
        repoUrl: "https://github.com/Hitesh070"
    },
    learning_system: {
        title: "Advance Online Learning System",
        subtitle: "Full-Stack Portal for Interactive Courses & Progress Analytics",
        diagramImg: "assets/learning_system_diagram.png",
        category: "Software & Web",
        img: "assets/project6.jpg",
        description: "A feature-complete online learning portal facilitating micro-courses, student-teacher workspace orchestration, live practice modules, and progress tracking.",
        highlights: [
            "Modular backend with user authentication and role-based access.",
            "Micro-courses interface with interactive quiz engines and score reports.",
            "SQL relational database schema for student records and course metrics."
        ],
        stack: ["Python", "JavaScript", "SQL", "PHP", "HTML5", "CSS3"],
        repoUrl: "https://github.com/Hitesh070"
    },
    goto_telescope: {
        title: "Custom GoTo Telescope Mount",
        subtitle: "3-Axis Motorized Alt-Azimuth Mount & Stellarium Bridge (PyQt6 / Arduino Uno)",
        diagramImg: "assets/goto_telescope_diagram.png",
        category: "Embedded & Robotics",
        img: "assets/goto_telescope_icon.png",
        description: "A precision 3-axis motorized astronomical telescope controller engineered for 60mm F/2.8 refractors. Pairs an Arduino Uno ATmega328P firmware engine with an asynchronous PyQt6 Fluent desktop client, bridging Stellarium via TCP/HTTP protocols, calculating real-time astrometric ephemeris, and executing automated V-curve autofocus routines.",
        highlights: [
            "Arduino Uno ATmega328P firmware orchestrating 3-axis motion (Azimuth, Altitude, and Motorized Focuser) using 28BYJ-48 steppers and ULN2003 drivers at 4075.77 steps/rev.",
            "Bidirectional Stellarium planetarium software integration via TCP server (Port 10001) and HTTP REST follower API (Port 8090) for synchronized sky slewing.",
            "Windows 11 Fluent PyQt6 desktop application featuring 20Hz tabular telemetry, real-time vector polar sky radar, and retina-protecting Pure-Red OLED Night Vision mode.",
            "Precision astrometry engine implementing Jean Meeus algorithms, coordinate precession, multi-rate tracking (Sidereal, Lunar, Solar, King refraction), and parabolic V-curve autofocusing.",
            "Hardware safety protocols including active solar proximity exclusion barriers, cable anti-wrap tracking with 1-click unwind, and global keyboard emergency aborts."
        ],
        stack: ["Python 3.12", "PyQt6 Fluent", "Arduino Uno", "Embedded C", "Stellarium Protocol", "Astrometry", "ULN2003 Drivers", "Hardware Diagnostics"],
        repoUrl: "https://github.com/Hitesh070/Custom-GoTo-Telescope"
    },
    solar_simulator: {
        title: "HI Grid — Solar Power System Simulator",
        subtitle: "Computational Rooftop PV Physics & Indian Discom Net-Metering Engine",
        diagramImg: "assets/solar_simulator_diagram.png",
        category: "Power & Energy Systems",
        description: "A physics-grade computational photovoltaic (PV) simulation platform specifically engineered for Indian residential and commercial rooftop solar installations. Simulates authentic flat RCC concrete terraces (chhat) with parapet walls and overhead tanks, evaluates real-time shadow casting using Three.js, and models 25-year Discom net-metering cash flows and PM Surya Ghar subsidies.",
        highlights: [
            "Authentic Indian flat RCC concrete terrace 3D architecture modeling parapet walls, mumty headroom, Sintex water tank, and elevated hot-dip GI strut mounting racks.",
            "Computational solar radiation physics utilizing Hay-Davies Plane of Array (POA) irradiance formulation and Sandia/King operating cell temperature equations.",
            "Interactive Leaflet GPS rooftop pinpoint map with live locality search and real-time satellite solar irradiance fetching via Open-Meteo API.",
            "India-specific Discom net-metering tariff models (BESCOM, BSES, MSEDCL, JVVNL, UGVCL) computing 25-year cumulative cash flow, LCOE, and PM Surya Ghar subsidies.",
            "Real-time Three.js 3D sun trajectory animation with accurate seasonal solar angles, shadow raytracing, and CEA carbon offset analytics."
        ],
        stack: ["React 18", "TypeScript", "Three.js", "Leaflet", "Tailwind CSS", "Vite", "Open-Meteo API", "PV Physics Engine"],
        repoUrl: "https://github.com/Hitesh070/Solar-Power-System-Simulator"
    }
};

function initProjectFiltersAndModals() {
    const filterBtns = document.querySelectorAll('.proj-filter-pill');
    const modalOverlay = document.getElementById('project-modal-overlay');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalBody = document.getElementById('modal-body');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-proj-filter');
            const allCards = document.querySelectorAll('#projects .project-editorial-card');
            allCards.forEach(card => {
                const cat = card.getAttribute('data-category') || '';
                const categories = cat.split(/\s+/);
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });

            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        });
    });

    document.querySelectorAll('[data-project-id]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const projId = trigger.getAttribute('data-project-id');
            const data = projectDetailsMap[projId];
            if (!data) return;

            if (window.gtag) {
                gtag('event', 'inspect_project', { 'project_id': projId, 'title': data.title });
            }

            modalBody.innerHTML = `
                <div style="margin-bottom:1.5rem;">
                    <span class="project-tag-badge" style="position:static; display:inline-block; margin-bottom:0.8rem;">${data.category}</span>
                    <h2 style="font-size: 1.8rem; font-weight:400; margin-bottom: 0.4rem;">${data.title}</h2>
                    <p style="color: var(--accent-blue); font-family: var(--font-mono); font-size: 0.9rem;">${data.subtitle}</p>
                </div>
                ${data.img ? `<img src="${data.img}" alt="${data.title}" style="width:100%; border-radius:var(--radius-md); margin-bottom:1.5rem; border:1px solid var(--border-subtle);">` : ''}
                <p style="font-size: 1rem; color: var(--text-secondary); margin-bottom: 1.5rem; line-height:1.7;">${data.description}</p>

                ${data.diagramImg ? `
                <div class="schematic-container" style="margin: 1.8rem 0; padding: 1.25rem; background: rgba(13, 17, 23, 0.85); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
                    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 0.9rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.6rem;">
                        <div style="display:flex; align-items:center; gap:0.5rem;">
                            <i class="fa-solid fa-diagram-project" style="color:var(--accent-blue); font-size:0.9rem;"></i>
                            <span style="font-family:var(--font-mono); font-size:0.75rem; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-primary); font-weight:600;">System Architecture &amp; Block Diagram</span>
                        </div>
                        <span style="font-family:var(--font-mono); font-size:0.7rem; color:var(--accent-green); background:rgba(0,255,102,0.08); padding:0.2rem 0.6rem; border-radius:12px; border:1px solid rgba(0,255,102,0.25);">
                            <i class="fa-solid fa-code-branch" style="margin-right:0.3rem;"></i>From GitHub README
                        </span>
                    </div>
                    <div style="text-align:center; overflow-x:auto; border-radius:var(--radius-sm); background:#05070a; padding:0.8rem; border:1px solid rgba(255,255,255,0.05);">
                        <img src="${data.diagramImg}" alt="${data.title} Block Diagram" style="max-width:100%; height:auto; display:inline-block; border-radius:var(--radius-sm);" loading="lazy" />
                    </div>
                </div>` : ''}
                
                <h4 style="font-size: 1.1rem; font-weight:500; margin-bottom: 0.8rem; color: var(--text-primary);">Key Architectural Highlights</h4>
                <ul style="padding-left: 1.2rem; margin-bottom: 1.5rem; color: var(--text-secondary); display:flex; flex-direction:column; gap:0.6rem; font-size:0.95rem;">
                    ${data.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>

                <h4 style="font-size: 1.1rem; font-weight:500; margin-bottom: 0.8rem; color: var(--text-primary);">Tech &amp; Tools Used</h4>
                <div class="tech-stack-row" style="margin-bottom: 1.8rem;">
                    ${data.stack.map(s => `<span>${s}</span>`).join('')}
                </div>

                <div style="padding-top:1rem; border-top:1px solid var(--border-subtle); display:flex; align-items:center; justify-content:space-between;">
                    <a href="${data.repoUrl}" target="_blank" class="btn-pill-primary" style="font-size:0.75rem; padding:0.5rem 1.2rem;">
                        <i class="fa-brands fa-github"></i> View GitHub Repo (Hitesh070)
                    </a>
                </div>
            `;

            modalOverlay.classList.add('active');
            if (window.lenisInstance) window.lenisInstance.stop();
        });
    });

    if (modalCloseBtn && modalOverlay) {
        modalCloseBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            if (window.lenisInstance) window.lenisInstance.start();
        });

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                if (window.lenisInstance) window.lenisInstance.start();
            }
        });
    }
}

/* ==========================================================================
   7. CONTACT FORM & TELEMETRY TRACKER
   ========================================================================== */
function initContactFormAndCopy() {
    const copyBtns = document.querySelectorAll('.btn-copy-mini');

    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy-val') || btn.getAttribute('data-copy') || 'hiteshvs616@gmail.com';
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy);
                showToast(`Copied ${textToCopy} to clipboard!`);
            }
        });
    });
}

function initTelemetryTracker() {
    const cvBtn = document.getElementById('download-cv-hero-btn');
    if (cvBtn) {
        cvBtn.addEventListener('click', () => {
            if (window.gtag) {
                gtag('event', 'download_resume', {
                    'event_category': 'Engagement',
                    'event_label': 'Hitesh_VS_Resume.pdf'
                });
            }
            showToast('Initiating Resume PDF Download...');
        });
    }
}

function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-blue"></i> <span>${msg}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.4s ease';
        setTimeout(() => toast.remove(), 400);
    }, 2600);
}


    // Contact Form Handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const nameInput = contactForm.querySelector('[name="name"]') || contactForm.querySelector('#name');
        const emailInput = contactForm.querySelector('[name="email"]') || contactForm.querySelector('#email');
        const messageInput = contactForm.querySelector('[name="message"]') || contactForm.querySelector('#message');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        const name = nameInput ? nameInput.value : '';
        const email = emailInput ? emailInput.value : '';
        const message = messageInput ? messageInput.value : '';

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Opening Mail Client...';
        }

        const mailtoUrl = `mailto:hiteshvs616@gmail.com?subject=${encodeURIComponent('Portfolio Contact from ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message)}`;
        window.location.href = mailtoUrl;

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Message Ready ✓';
          }
          contactForm.reset();
        }, 1200);
      });
    }
  