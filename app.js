/* ==========================================================================
   ATAD DIGITAL - TWO-WAY SLOW CINEMATIC ASSEMBLY/DISASSEMBLY ENGINE
   GSAP ScrollTrigger (Full Bi-directional Scrub) + Lenis Smooth Scroll
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 0. LENIS SMOOTH SCROLL INITIALIZATION (Available globally for all modules)
  const lenis = new Lenis({
    duration: 1.6,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.8,
    touchMultiplier: 1.0,
    syncTouch: false,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);


  // 1. DYNAMIC MOUSE RADIATION SPOTLIGHT & SHADER TRACKING
  const spotlight = document.getElementById('mouseSpotlight');
  const cursorLaser = document.getElementById('cursorLaser');
  const glassCards = document.querySelectorAll('.glass-element');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentSpotX = mouseX;
  let currentSpotY = mouseY;

  // High Performance Mouse Tracking with Passive Event
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorLaser) {
      cursorLaser.style.left = `${mouseX}px`;
      cursorLaser.style.top = `${mouseY}px`;
    }
  }, { passive: true });

  // Targeted Card Spotlight (Only calculates for hovered card, zero global reflows)
  glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    }, { passive: true });
  });

  let isSpotlightRunning = false;
  function animateSpotlight() {
    if (document.hidden) {
      isSpotlightRunning = false;
      return;
    }
    isSpotlightRunning = true;
    currentSpotX += (mouseX - currentSpotX) * 0.12;
    currentSpotY += (mouseY - currentSpotY) * 0.12;

    if (spotlight) {
      spotlight.style.left = `${currentSpotX}px`;
      spotlight.style.top = `${currentSpotY}px`;
    }

    requestAnimationFrame(animateSpotlight);
  }
  animateSpotlight();


  // 2. BACKGROUND MATRIX DUST PARTICLES WITH CURIOUS AI BEHAVIOR
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    let lastMouseMove = Date.now();
    let isCuriousGathering = false;

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    window.addEventListener('mousemove', (e) => {
      const now = Date.now();
      const timeSinceLast = now - lastMouseMove;

      // When moving after being stationary/curious: disperse smoothly across the full screen
      if (isCuriousGathering || timeSinceLast > 3000) {
        particles.forEach(p => {
          const angle = Math.atan2(p.y - mouseY, p.x - mouseX) + (Math.random() - 0.5) * 1.4;
          const fleeSpeed = Math.random() * 3.2 + 1.8;
          p.vx = Math.cos(angle) * fleeSpeed;
          p.vy = Math.sin(angle) * fleeSpeed;
        });
      }

      lastMouseMove = now;
      isCuriousGathering = false;
    });

    let shockwaves = [];
    let shootingStars = [];

    // 1.1 INTERACTIVE CLICK SHOCKWAVES & COSMIC SHOOTING STARS
    window.addEventListener('pointerdown', (e) => {
      // Don't trigger on interactive buttons or nav
      if (e.target.closest('a, button, input, .step-indicator')) return;

      const clickX = e.clientX;
      const clickY = e.clientY;

      // Spawn Expanding Cyan/Purple Energy Shockwave
      shockwaves.push({
        x: clickX,
        y: clickY,
        radius: 5,
        maxRadius: Math.random() * 80 + 120,
        color: Math.random() > 0.5 ? '#00f0ff' : '#b026ff',
        alpha: 0.85,
        lineWidth: 3
      });

      // Spawn a blazing Cosmic Shooting Star
      const startX = Math.random() * width * 0.8;
      const startY = Math.random() * height * 0.3;
      const angle = (Math.PI / 4) + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 12 + 16;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: Math.random() * 80 + 90,
        color: '#00f0ff',
        alpha: 1,
        life: 1
      });

      // Gently push nearby stars with a water wave ripple
      particles.forEach(p => {
        const dx = p.x - clickX;
        const dy = p.y - clickY;
        const dist = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
        if (dist < 180) {
          const force = (1 - dist / 180) * 8;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      });
    });

    class MatrixParticle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2.8 + 1.8; // Enlarged star particles
        this.color = Math.random() > 0.5 ? '#00f0ff' : (Math.random() > 0.3 ? '#b026ff' : '#ffffff');
        this.baseAlpha = Math.random() * 0.45 + 0.25;
        this.alpha = this.baseAlpha;
      }
      update() {
        this.vx *= 0.98;
        this.vy *= 0.98;

        if (isCuriousGathering) {
          // Slow, Gentle Directional Migration Towards Mouse Position
          const toMouseX = mouseX - this.x;
          const toMouseY = mouseY - this.y;
          const dist = Math.max(Math.sqrt(toMouseX * toMouseX + toMouseY * toMouseY), 1);

          if (dist > 30) {
            this.vx += (toMouseX / dist) * 0.035;
            this.vy += (toMouseY / dist) * 0.035;
          }

          const curSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
          if (curSpeed > 1.3) {
            this.vx = (this.vx / curSpeed) * 1.3;
            this.vy = (this.vy / curSpeed) * 1.3;
          }

          this.alpha = Math.min(this.baseAlpha + 0.25, 0.85);
        } else {
          // Normal Ambient Floating Across Full Screen
          const curSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
          if (curSpeed < 0.2) {
            this.vx += (Math.random() - 0.5) * 0.1;
            this.vy += (Math.random() - 0.5) * 0.1;
          }
          this.alpha += (this.baseAlpha - this.alpha) * 0.05;
        }

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }
      draw(warpScale = 1) {
        ctx.save();
        ctx.beginPath();
        if (warpScale > 1.05) {
          // Scroll Warp Streak
          ctx.ellipse(this.x, this.y, this.radius, this.radius * warpScale, 0, 0, Math.PI * 2);
        } else {
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        }
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = this.radius * (isCuriousGathering ? 3.5 : 2.5);
        ctx.fill();
        ctx.restore();
      }
    }

    const particleCount = window.innerWidth < 768 ? 40 : 80;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new MatrixParticle());
    }

    function renderCanvas() {
      // Check 3-second stillness timer
      if (Date.now() - lastMouseMove > 3000) {
        isCuriousGathering = true;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Calculate Scroll-Velocity Warp Factor
      const scrollVelocity = lenis ? Math.abs(lenis.velocity || 0) : 0;
      const warpScale = Math.min(1 + scrollVelocity * 0.06, 2.8);

      // 2. Draw Interactive Constellation Connections
      const maxConnectDist = isCuriousGathering ? 130 : 100;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxConnectDist) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = isCuriousGathering ? '#00f0ff' : 'rgba(0, 240, 255, 0.8)';
            ctx.globalAlpha = (1 - dist / maxConnectDist) * (isCuriousGathering ? 0.25 : 0.12);
            ctx.lineWidth = isCuriousGathering ? 0.8 : 0.6;
            ctx.stroke();
          }
        }
      }
      particles.forEach(p => { p.update(); p.draw(warpScale); });

      // 3. Draw Click Shockwave Ripples
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += 3.5;
        sw.alpha -= 0.022;

        if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = sw.alpha;
        ctx.lineWidth = sw.lineWidth * (sw.alpha / 0.85);
        ctx.shadowColor = sw.color;
        ctx.shadowBlur = 15;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Draw Cosmic Shooting Stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const star = shootingStars[i];
        star.x += star.vx;
        star.y += star.vy;
        star.life -= 0.025;

        if (star.life <= 0 || star.x > width + 100 || star.y > height + 100) {
          shootingStars.splice(i, 1);
          continue;
        }

        ctx.save();
        const tailX = star.x - (star.vx / 16) * star.length;
        const tailY = star.y - (star.vy / 16) * star.length;

        const starGrad = ctx.createLinearGradient(tailX, tailY, star.x, star.y);
        starGrad.addColorStop(0, 'rgba(0, 240, 255, 0)');
        starGrad.addColorStop(0.7, 'rgba(0, 240, 255, 0.6)');
        starGrad.addColorStop(1, '#ffffff');

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(star.x, star.y);
        ctx.strokeStyle = starGrad;
        ctx.lineWidth = 2.5;
        ctx.globalAlpha = star.life;
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 14;
        ctx.stroke();
        ctx.restore();
      }

      if (!document.hidden) {
        requestAnimationFrame(renderCanvas);
      }
    }
    renderCanvas();

    // Global Visibility Handler (Puts rendering to sleep when tab is hidden, wakes immediately)
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        requestAnimationFrame(renderCanvas);
        if (!isSpotlightRunning) animateSpotlight();
      }
    });
  }


    // 2.2 3D HOLOGRAPHIC PARALLAX CARD TILT INTERACTION
  const tiltCards = document.querySelectorAll('.glass-element, .spec-tile, .docking-station-card, .capsule');
  tiltCards.forEach(card => {
    // ONLY exclude the AI Architect card itself from 3D tilt distortion - keep all other sections and cards interactive
    if (card.id === 'aiArchitectCard' || card.classList.contains('ai-architect-card')) {
      return;
    }

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        scale: 1.025,
        transformPerspective: 1000,
        duration: 0.25,
        ease: 'power1.out',
        overwrite: 'auto'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    });
  });


  // 4. ANTI-GRAVITY ELASTIC RUBBER FOR MAIN PAGES NAVIGATION
  const rubberPill = document.getElementById('rubberPill');
  const navMenu = document.getElementById('navMainMenu');
  const pageLinks = document.querySelectorAll('.nav-page-link');
  let currentActivePageIndex = 0;

  pageLinks.forEach((link, idx) => {
    if (link.classList.contains('active')) currentActivePageIndex = idx;
  });

  function moveRubberPill(targetIndex, animate = true) {
    if (window.innerWidth <= 850 || !rubberPill || !navMenu || !pageLinks[targetIndex]) return;

    const menuRect = navMenu.getBoundingClientRect();
    const targetEl = pageLinks[targetIndex];
    const targetRect = targetEl.getBoundingClientRect();

    const targetLeft = targetRect.left - menuRect.left;
    const targetWidth = targetRect.width;

    const currentLeft = parseFloat(rubberPill.dataset.curLeft != null ? rubberPill.dataset.curLeft : targetLeft);
    const currentWidth = parseFloat(rubberPill.dataset.curWidth != null ? rubberPill.dataset.curWidth : targetWidth);

    rubberPill.dataset.curLeft = targetLeft;
    rubberPill.dataset.curWidth = targetWidth;

    if (!animate || (Math.abs(targetLeft - currentLeft) < 1 && Math.abs(targetWidth - currentWidth) < 1)) {
      gsap.set(rubberPill, {
        left: targetLeft,
        width: targetWidth,
        scaleY: 1
      });
      return;
    }

    gsap.killTweensOf(rubberPill);
    const rubberTl = gsap.timeline();

    if (targetLeft > currentLeft) {
      // Moving Forward
      const fullSpan = (targetLeft + targetWidth) - currentLeft;
      rubberTl
        .to(rubberPill, {
          width: fullSpan,
          scaleY: 0.78,
          duration: 0.18,
          ease: 'power2.in'
        }, 0)
        .to(rubberPill, {
          left: targetLeft,
          width: targetWidth,
          scaleY: 1,
          duration: 0.52,
          ease: 'elastic.out(1.15, 0.42)'
        }, 0.12);
    } else {
      // Moving Backward
      const fullSpan = (currentLeft + currentWidth) - targetLeft;
      rubberTl
        .to(rubberPill, {
          left: targetLeft,
          width: fullSpan,
          scaleY: 0.78,
          duration: 0.18,
          ease: 'power2.in'
        }, 0)
        .to(rubberPill, {
          width: targetWidth,
          scaleY: 1,
          duration: 0.52,
          ease: 'elastic.out(1.15, 0.42)'
        }, 0.12);
    }
  }

  // Interactive Hover and Leave Elastic Physics
  pageLinks.forEach((link, idx) => {
    link.addEventListener('mouseenter', () => {
      moveRubberPill(idx, true);
    });
  });

  navMenu?.addEventListener('mouseleave', () => {
    moveRubberPill(currentActivePageIndex, true);
  });

  // Init position accurately on load and resize
  function initRubberPosition() {
    moveRubberPill(currentActivePageIndex, false);
  }

  window.addEventListener('resize', initRubberPosition);
  initRubberPosition();
  window.addEventListener('load', initRubberPosition);
  setTimeout(initRubberPosition, 100);


  // =========================================================================
  // 5. TWO-WAY SLOW CINEMATIC ASSEMBLY & DISASSEMBLY TIMELINES (INDEX ONLY)
  // =========================================================================
  if (document.getElementById('mainFlow')) {
    const mm = gsap.matchMedia();

    // DESKTOP: FULL 3D EXPANSIVE CINEMATICS (Min-width: 851px)
    mm.add("(min-width: 851px)", () => {

      // --- SECTION 1: Launchpad ---
      const sec1Tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene1',
        start: 'top top',
        end: 'bottom top',
        scrub: 2.2, // Ultra-slow and visible
      }
    });

    sec1Tl
      .to('#scene1 .capsule', {
        scale: 0.1,
        opacity: 0,
        y: -140,
        rotateZ: 18,
        stagger: 0.08,
        ease: 'power2.inOut'
      }, 0)
      .to('#scene1 .master-hero-title', {
        scale: 0.75,
        opacity: 0,
        y: -100,
        ease: 'power2.inOut'
      }, 0)
      .to('#scene1 .master-hero-desc, #scene1 .hero-chip, #scene1 .scroll-down-hint', {
        opacity: 0,
        y: -60,
        ease: 'power2.inOut'
      }, 0.1);


    // --- SECTION 1.5: Strategic Partnership & Value (Two-way Assembly & Disassembly) ---
    const secValueTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#sceneValue',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2.2,
      }
    });

    secValueTl
      .fromTo('#sceneValue .video-glass-card',
        { scale: 0.2, rotationY: 45, opacity: 0, z: -500, y: 100 },
        { scale: 1, rotationY: 0, opacity: 1, z: 0, y: 0, ease: 'power2.out', duration: 0.4 },
        0
      )
      .fromTo('#sceneValue .scene-narrative',
        { x: 120, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out', duration: 0.4 },
        0
      )
      .fromTo('#sceneValue .usecase-list li',
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.06, ease: 'power2.out', duration: 0.35 },
        0.1
      )
      .fromTo('#sceneValue .cap-pill',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.05, ease: 'back.out(1.6)', duration: 0.35 },
        0.15
      )
      .to({}, { duration: 0.2 })
      .to('#sceneValue .video-glass-card',
        { scale: 0.3, rotationY: -35, opacity: 0, z: -350, y: -120, ease: 'power2.in', duration: 0.4 },
        0.6
      )
      .to('#sceneValue .scene-narrative',
        { x: -100, opacity: 0, ease: 'power2.in', duration: 0.4 },
        0.6
      );


    // --- SECTION 2: Flutter Lab (Two-way Assembly & Disassembly) ---
    const sec2Tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene2',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2.2,
      }
    });

    // Phase 1 (0% -> 40%): Build & Assemble into place
    sec2Tl
      .fromTo('#scene2 .layer-screen', 
        { scale: 0.15, rotationY: 65, rotationX: -25, opacity: 0, z: -600, y: 120 },
        { scale: 1, rotationY: 0, rotationX: 0, opacity: 1, z: 0, y: 0, ease: 'power2.out', duration: 0.4 },
        0
      )
      .fromTo('#scene2 .chip-node', 
        { scale: 0, opacity: 0, y: 80 },
        { scale: 1, opacity: 1, y: 0, stagger: 0.06, ease: 'back.out(1.8)', duration: 0.35 },
        0.1
      )
      .fromTo('#scene2 .scene-narrative', 
        { x: -140, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out', duration: 0.4 },
        0
      )
      .fromTo('#scene2 .spec-tile', 
        { x: -80, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.06, ease: 'power2.out', duration: 0.35 },
        0.1
      )
      // Phase 2 (40% -> 60%): Rest in view (Full glory)
      .to({}, { duration: 0.2 })
      // Phase 3 (60% -> 100%): Disassemble out into the top
      .to('#scene2 .layer-screen', 
        { scale: 0.2, rotationY: -45, opacity: 0, z: -400, y: -140, ease: 'power2.in', duration: 0.4 },
        0.6
      )
      .to('#scene2 .chip-node', 
        { scale: 0, opacity: 0, y: -60, stagger: 0.05, ease: 'power2.in', duration: 0.3 },
        0.65
      )
      .to('#scene2 .scene-narrative, #scene2 .spec-tile', 
        { x: 100, opacity: 0, ease: 'power2.in', duration: 0.4 },
        0.6
      );


    // --- SECTION 3: E-Commerce Store (Two-way Assembly & Disassembly) ---
    const sec3Tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene3',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2.2,
      }
    });

    // Phase 1 (0% -> 40%): Build & Assemble
    sec3Tl
      .fromTo('#scene3 .ecom-cart-visual',
        { scale: 0.15, rotationY: -60, rotationX: 25, opacity: 0, z: -500, y: 120 },
        { scale: 1, rotationY: 0, rotationX: 0, opacity: 1, z: 0, y: 0, ease: 'power2.out', duration: 0.4 },
        0
      )
      .fromTo('#scene3 .card-mada',
        { x: 160, y: -100, scale: 0.3, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, ease: 'back.out(1.6)', duration: 0.35 },
        0.1
      )
      .fromTo('#scene3 .card-stats',
        { x: -160, y: 100, scale: 0.3, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, ease: 'back.out(1.6)', duration: 0.35 },
        0.15
      )
      .fromTo('#scene3 .scene-narrative',
        { x: 140, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out', duration: 0.4 },
        0
      )
      .fromTo('#scene3 .spec-tile',
        { x: 80, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.06, ease: 'power2.out', duration: 0.35 },
        0.1
      )
      // Phase 2 (40% -> 60%): Rest in view
      .to({}, { duration: 0.2 })
      // Phase 3 (60% -> 100%): Disassemble out into the top
      .to('#scene3 .ecom-cart-visual',
        { scale: 0.2, rotationY: 45, opacity: 0, z: -400, y: -140, ease: 'power2.in', duration: 0.4 },
        0.6
      )
      .to('#scene3 .card-mada, #scene3 .card-stats',
        { scale: 0, opacity: 0, y: -60, stagger: 0.05, ease: 'power2.in', duration: 0.3 },
        0.65
      )
      .to('#scene3 .scene-narrative, #scene3 .spec-tile',
        { x: -100, opacity: 0, ease: 'power2.in', duration: 0.4 },
        0.6
      );


    // --- SECTION 4: Web Matrix (Two-way Assembly & Disassembly) ---
    const sec4Tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene4',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2.2,
      }
    });

    // Phase 1 (0% -> 40%): Build & Assemble
    sec4Tl
      .fromTo('#scene4 .scene-header-center',
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out', duration: 0.35 },
        0
      )
      .fromTo('#scene4 .web-card',
        { y: 180, rotationX: 45, scale: 0.7, opacity: 0 },
        { y: 0, rotationX: 0, scale: 1, opacity: 1, stagger: 0.08, ease: 'back.out(1.5)', duration: 0.4 },
        0.05
      )
      .fromTo('#scene4 .meter-circle',
        { scale: 0, rotation: -260 },
        { scale: 1, rotation: 0, ease: 'back.out(1.8)', duration: 0.35 },
        0.2
      )
      // Phase 2 (40% -> 60%): Rest in view
      .to({}, { duration: 0.2 })
      // Phase 3 (60% -> 100%): Disassemble out into the top
      .to('#scene4 .web-card',
        { y: -160, rotationX: -35, scale: 0.75, opacity: 0, stagger: 0.06, ease: 'power2.in', duration: 0.4 },
        0.6
      )
      .to('#scene4 .scene-header-center',
        { y: -60, opacity: 0, ease: 'power2.in', duration: 0.3 },
        0.65
      );


    // --- SECTION 5: AI Automation (Two-way Assembly & Disassembly) ---
    const sec5Tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene5',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2.2,
      }
    });

    // Phase 1 (0% -> 40%): Build & Assemble
    sec5Tl
      .fromTo('#scene5 .ai-core-visual',
        { scale: 0.2, rotationZ: 45, opacity: 0, z: -500 },
        { scale: 1, rotationZ: 0, opacity: 1, z: 0, ease: 'power2.out', duration: 0.4 },
        0
      )
      .fromTo('#scene5 .scene-narrative',
        { x: -140, opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out', duration: 0.4 },
        0
      )
      .fromTo('#scene5 .pipeline-node',
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.08, ease: 'power2.out', duration: 0.35 },
        0.1
      )
      .fromTo('#scene5 .neural-wire',
        { scaleY: 0, transformOrigin: 'top' },
        { scaleY: 1, stagger: 0.08, ease: 'power1.inOut', duration: 0.3 },
        0.15
      )
      // Phase 2 (40% -> 60%): Rest in view
      .to({}, { duration: 0.2 })
      // Phase 3 (60% -> 100%): Disassemble out into the top
      .to('#scene5 .ai-core-visual',
        { scale: 0.2, rotationZ: -30, opacity: 0, y: -120, ease: 'power2.in', duration: 0.4 },
        0.6
      )
      .to('#scene5 .pipeline-node, #scene5 .scene-narrative',
        { x: 100, opacity: 0, ease: 'power2.in', duration: 0.4 },
        0.6
      );


    // --- SECTION 6: Contact & Docking (Two-way Assembly & Disassembly) ---
    const sec6Tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scene6',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 2.2,
      }
    });

    sec6Tl
      .fromTo('#scene6 .docking-station-card',
        { scale: 0.65, opacity: 0, y: 140 },
        { scale: 1, opacity: 1, y: 0, ease: 'power2.out', duration: 0.5 },
        0
      )
      .fromTo('#scene6 .channel-btn',
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, ease: 'back.out(1.6)', duration: 0.4 },
        0.15
      )
      .fromTo('#scene6 .bot-docking-pad',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'back.out(1.8)', duration: 0.4 },
        0.25
      );

    }); // End Desktop MatchMedia (min-width: 851px)

    // MOBILE: CLEAN, FAST, ROCK-SOLID VERTICAL SCROLL FLOW (Max-width: 850px)
    mm.add("(max-width: 850px)", () => {
      // 1. Scene 1 (Hero): Animate entrance immediately on mobile, never reverse or hide
      gsap.from('#scene1 .anim-node, #scene1 .capsule', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'all'
      });

      // 2. Subsequent Scenes: Trigger smooth entrance once when scrolling into view
      const scrollScenes = ['#sceneValue', '#scene2', '#scene3', '#scene4', '#scene5', '#scene6'];
      scrollScenes.forEach(secId => {
        const sec = document.querySelector(secId);
        if (!sec) return;
        const targets = sec.querySelectorAll('.anim-node, .glass-element, .scene-narrative, .web-card, .video-glass-card, .docking-station-card, .scene-badge, .spec-tile');
        if (targets.length) {
          gsap.from(targets, {
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
              once: true
            },
            y: 24,
            opacity: 0,
            duration: 0.55,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'all'
          });
        }
      });
    });

  }


  // 6. SMOOTH NAV LINKS
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        lenis.scrollTo(targetElement, { duration: 1.6 });
      }
    });
  });


  // 7. FLOATING BACK TO TOP BUTTON & SCROLL PROGRESS RING
  const backToTopBtn = document.getElementById('backToTopBtn');
  const scrollCircle = document.getElementById('scrollProgressCircle');
  const ringCircumference = 125.66; // 2 * PI * 20

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    
    // Toggle visibility smoothly
    if (scrollY > 320) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }

    // Update circular progress ring
    if (scrollCircle && totalScroll > 0) {
      const progress = Math.min(scrollY / totalScroll, 1);
      const offset = ringCircumference - (progress * ringCircumference);
      scrollCircle.style.strokeDashoffset = offset;
    }
  });

  backToTopBtn?.addEventListener('click', () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.8 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });


  // 8. SERVICES INTERACTIVE BENTO FILTER TABS
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const bentoCards = document.querySelectorAll('.bento-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      bentoCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCat === filterValue) {
          gsap.to(card, {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            ease: 'power2.out',
            onStart: () => { card.style.display = card.classList.contains('bento-span-2') ? 'grid' : 'flex'; }
          });
        } else {
          gsap.to(card, {
            opacity: 0,
            scale: 0.94,
            duration: 0.25,
            ease: 'power2.in',
            onComplete: () => { card.style.display = 'none'; }
          });
        }
      });
    });
  });


  // 9. CYBER LIGHT/DARK THEME SWITCHER CONTROLLER
  const themeToggle = document.getElementById('themeToggle');

  function applyTheme(isLight, animated = true) {
    if (isLight) {
      document.body.classList.add('light-mode');
      localStorage.setItem('fan_theme', 'light');
    } else {
      document.body.classList.remove('light-mode');
      localStorage.setItem('fan_theme', 'dark');
    }

    if (animated) {
      document.querySelectorAll('.theme-toggle-floating').forEach(btn => {
        gsap.fromTo(btn, 
          { rotate: -45, scale: 0.75 }, 
          { rotate: 0, scale: 1, duration: 0.5, ease: 'back.out(2.5)' }
        );
      });
    }
  }

  // Initialize saved theme on page load
  const savedTheme = localStorage.getItem('fan_theme');
  if (savedTheme === 'light') {
    applyTheme(true, false);
  } else {
    applyTheme(false, false);
  }

  document.querySelectorAll('.theme-toggle-floating').forEach(btn => {
    btn.addEventListener('click', () => {
      const isCurrentlyLight = document.body.classList.contains('light-mode');
      applyTheme(!isCurrentlyLight, true);
    });
  });


  // 10. RESPONSIVE MOBILE NAVIGATION DRAWER CONTROLLER
  const navFolder = document.getElementById('navFolder');
  const navMainMenu = document.getElementById('navMainMenu');
  let mobileMenuBtn = document.getElementById('mobileMenuBtn');

  // Inject mobile toggle button if not already present in HTML
  if (navFolder && !mobileMenuBtn) {
    const controls = document.createElement('div');
    controls.className = 'mobile-nav-controls';
    controls.innerHTML = `
      <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="فتح القائمة">
        <i class="fa-solid fa-bars"></i>
      </button>
    `;
    navFolder.appendChild(controls);
    mobileMenuBtn = document.getElementById('mobileMenuBtn');
  }

  // Ensure a dedicated mobile CTA exists inside navMainMenu
  if (navMainMenu && !navMainMenu.querySelector('.mobile-only-cta')) {
    const mobileCta = document.createElement('a');
    mobileCta.href = document.getElementById('quickContactBtn')?.getAttribute('href') || '#scene6';
    mobileCta.className = 'nav-page-link mobile-only-cta';
    mobileCta.innerHTML = `<span>طلب مشروع</span> <i class="fas fa-arrow-left"></i>`;
    navMainMenu.appendChild(mobileCta);
  }

  function toggleMobileMenu(forceClose = false) {
    if (!navMainMenu || !mobileMenuBtn) return;
    const isOpen = navMainMenu.classList.contains('open');
    const shouldOpen = forceClose ? false : !isOpen;

    if (shouldOpen) {
      navMainMenu.classList.add('open');
      mobileMenuBtn.classList.add('active');
      mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
      navMainMenu.classList.remove('open');
      mobileMenuBtn.classList.remove('active');
      mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  }

  mobileMenuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMobileMenu();
  });

  // Close mobile drawer when clicking outside
  document.addEventListener('click', (e) => {
    if (navMainMenu && navMainMenu.classList.contains('open')) {
      if (!navMainMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        toggleMobileMenu(true);
      }
    }
  });

  // Close mobile drawer when selecting any link
  navMainMenu?.querySelectorAll('.nav-page-link').forEach(link => {
    link.addEventListener('click', () => {
      toggleMobileMenu(true);
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 850 && navMainMenu && navMainMenu.classList.contains('open')) {
      toggleMobileMenu(true);
    }
  });



// =========================================================================
  // 11. BILINGUAL INTERNATIONALIZATION (AR / EN) & ROTATING HERO CHIP
  // =========================================================================
  const heroRotatingMessages = {
    ar: [
      'نظام البناء البرمجي المتكامل 2026',
      'محرك التجارب الرقمية والذكاء الاصطناعي 3D',
      'معمارية سحابية وتطبيقات فائقة السرعة',
      'حلول برمجية استثنائية تقود أعمالك للريادة'
    ],
    en: [
      'Integrated Software Engineering System 2026',
      'Realtime 3D Engine & AI-Driven Experiences',
      'High-Velocity Cloud & Mobile Architecture',
      'Exceptional Engineering Scaling Your Enterprise'
    ]
  };

  let currentChipIndex = 0;
  let chipTimer = null;

  function initHeroChipRotation() {
    const chipText = document.getElementById('heroChipText');
    if (!chipText) return;

    if (chipTimer) clearInterval(chipTimer);

    chipTimer = setInterval(() => {
      const lang = localStorage.getItem('fan_lang') || 'ar';
      const msgs = heroRotatingMessages[lang] || heroRotatingMessages.ar;
      currentChipIndex = (currentChipIndex + 1) % msgs.length;
      const nextMsg = msgs[currentChipIndex];

      if (typeof gsap !== 'undefined') {
        gsap.to(chipText, {
          y: -10,
          opacity: 0,
          duration: 0.28,
          ease: 'power2.in',
          onComplete: () => {
            chipText.textContent = nextMsg;
            gsap.fromTo(chipText, 
              { y: 10, opacity: 0 }, 
              { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
            );
          }
        });
      } else {
        chipText.textContent = nextMsg;
      }
    }, 3200);
  }

  const i18nContent = {
    ar: {
      pageTitle: "فن البرمجية | شريكك التقني لتطوير التطبيقات والأنظمة السحابية والأتمتة",
      btnLabel: "EN",
      btnTitle: "Switch to English / تبديل إلى الإنجليزية",
      bubbleTag: '<i class="fas fa-microchip"></i> منصة فن الذكية',
      bubbleMsg: "مرحباً بك! أنا رفيقك البرمجي، انزل بالسكرول لترى العالم وهو يُبنى قطعة قطعة 👇",
      botLoader: "جاري تحميل مجسم الـ 3D...",
      siteTitle: '<span class="title-highlight">البرمجية</span>',
      navHome: "الرئيسية",
      navAbout: "من نحن",
      navServices: "خدماتنا",
      navBlog: "المدونة",
      navCta: "طلب مشروع",
      heroChip: "نظام البناء البرمجي المتكامل 2026",
      heroTitle: 'نحن لا نكتب أكواداً عادية..<br><span class="glow-cyan-text">نحن نبني كيانات برمجية حية</span>',
      heroDesc: 'تطبيقات <strong>Flutter</strong> فائقة الرشاقة، <strong>متاجر رقمية</strong> تضاعف التحويل، <strong>منصات سحابية</strong>، و<strong>روبوتات أتمتة</strong> تحررك من المهام الروتينية.',
      capsule1: "تطبيقات فلوتر 60fps",
      capsule2: "متاجر إلكترونية متكاملة",
      capsule3: "منصات ويب حديثة",
      capsule4: "أنظمة أتمتة ذكية",
      valBadge: '<i class="fas fa-cube"></i> شراكة تقنية مستدامة',
      valTitle: 'هندسة وبناء التطبيقات والأنظمة <br><span class="glow-gold-text">نصنع منتجك ونقوده نحو الريادة والنمو</span>',
      valDesc: "لا يقتصر العمل على مجرد كتابة الأكواد، بل تقديم منظومة تقنية متكاملة لإدارة وتطوير وتوسيع منتجك الرقمي من الفكرة وحتى الإطلاق والنمو المستمر.",
      valLabel: "سواء كان هدفك:",
      valBullet1: '<i class="fas fa-circle-dot"></i> التخطيط لإطلاق تطبيق أو منصة جديدة وتحويل الفكرة لمنتج رقمي متكامل.',
      valBullet2: '<i class="fas fa-circle-dot"></i> امتلاك نظام قائم والحاجة لتطوير بنيته التحتية وتحديثه بأحدث المعايير.',
      valBullet3: '<i class="fas fa-circle-dot"></i> معالجة تحديات السرعة، استقرار السيرفرات، وتجربة المستخدم.',
      valBullet4: '<i class="fas fa-circle-dot"></i> استلام وإعادة هيكلة وتأمين المشاريع البرمجية باحترافية تامة.',
      valPill1: '<i class="fas fa-circle-check"></i> بناء وتطوير تطبيقات احترافية',
      valPill2: '<i class="fas fa-circle-check"></i> إدارة وتوسيع المنتجات الرقمية',
      valPill3: '<i class="fas fa-circle-check"></i> تحسين الأداء وتجربة المستخدم',
      valPill4: '<i class="fas fa-circle-check"></i> الدعم الفني واستقرار الأنظمة',
      valCta: "تواصل مع المستشار التقني الآن",
      valVideoTag: '<i class="fas fa-shield-halved"></i> منهجية بناء وهندسة الأنظمة',
      valVideoSub: '<i class="fas fa-microchip"></i> معايير برمجية عالمية',
      s2Badge: '<i class="fab fa-flutter"></i> معمل هندسة الهواتف',
      s2Title: 'بناء تطبيقات فلوتر <br><span class="glow-cyan-text">Native & Ultra-Smooth</span>',
      s2Desc: "نجمع أجزاء التطبيق قطعة وراء قطعة: معمارية برمجية صلبة، سرعة استجابة مذهلة 60 إطار في الثانية، ودعم كامل لكافة أنظمة iOS و Android.",
      s2Spec1Desc: "فصل تام للطبقات وسهولة التوسع المستقبلي",
      s2Spec2Desc: "مزامنة بيانات لحظية وإشعارات فورية دقيقة",
      s2Spec3Title: "جاهزية تامة لمتاجر التطبيقات",
      s2Spec3Desc: "اعتماد كامل لمعايير App Store و Google Play",
      s3Floater1Sub: "مدى & Apple Pay",
      s3Floater1Title: "دفع فوري وآمن 100%",
      s3Floater2Label: "معدل المبيعات",
      s3Badge: '<i class="fas fa-store"></i> متجر المستقبل',
      s3Title: 'متاجر إلكترونية <br><span class="glow-purple-text">تستقطب العملاء وتضاعف أرباحك</span>',
      s3Desc: "نصمم متاجر احترافية بمحركات متطورة وسريعة جداً، مع تجربة شراء سلسة تشجع العميل على إتمام الطلب بنقرة واحدة فقط.",
      s3Spec1Title: "تكامل بوابات الدفع والتقسيط",
      s3Spec1Desc: "ربط رسمي مع ميسر، تابي، تمارا، وباي بال",
      s3Spec2Title: "الربط الآلي لشركات الشحن",
      s3Spec2Desc: "طباعة البوليصات والتتبع التلقائي للطلبات",
      s3Spec3Title: "لوحة قيادة وتحليلات مبيعات حية",
      s3Spec3Desc: "متابعة حركة المخزون والعملاء الأكثر ولاءً",
      s4Badge: '<i class="fas fa-code"></i> المنصات السحابية',
      s4Title: 'مواقع وتطبيقات ويب <span class="glow-cyan-text">تبني هويتك الرقمية</span>',
      s4Desc: "هندسة متقدمة مبنية على أحدث تقنيات Next.js و React لسرعة تحميل فائقة وتوافق مطلق مع محركات البحث.",
      s4Card1Title: "تطبيقات ويب فائقة السرعة",
      s4Card1Desc: "لوحات تحكم تفاعلية، منصات SaaS، وتطبيقات إدارة الأعمال متكاملة الصلاحيات.",
      s4Card2Title: "أعلى معايير الـ SEO والأداء",
      s4Card2Desc: "صفحات فائقة السرعة تضمن ظهورك في المراتب الأولى على Google Core Vitals.",
      s4Card3Title: "سيرفرات سحابية وحماية مشددة",
      s4Card3Desc: "قواعد بيانات موثوقة ونظم توثيق أمنية عالية التحمل (Postgres, Node, Redis).",
      s5Badge: '<i class="fas fa-robot"></i> مصفوفة الأتمتة والذكاء الاصطناعي',
      s5Title: 'أنظمة وروبوتات ذكية <br><span class="glow-emerald-text">تعمل بدلاً منك 24 ساعة</span>',
      s5Desc: "نصمم مسارات عمل برمجية (Python, n8n, Webhooks, AI Agents) لربط خدماتك ببعضها وأتمتة الردود، الفواتير، ومزامنة البيانات تلقائياً.",
      s5Node1Title: "1. التقاط الحدث اللحظي",
      s5Node1Desc: "(رسالة واتساب، طلب متجر، إشعار سحابي)",
      s5Node2Title: "2. المعالجة بذكاء اصطناعي مخصص",
      s5Node2Desc: "(تصنيف العميل، تحليل الطلب، تجهيز الرد)",
      s5Node3Title: "3. التنفيذ والأرشفة اللحظية",
      s5Node3Desc: "(إصدار فاتورة، تحديث المخزون، إشعار الفريق)",
      s6Badge: '<i class="fas fa-rocket"></i> محطة هبوط البوت والجاهزية',
      s6Title: 'جاهز لتحويل فكرتك إلى <br><span class="glow-cyan-text">واقع برمجـي استثنائـي؟</span>',
      s6Desc: "دعنا نبدأ في صياغة مشروعك القادم بنفس الدقة والسحر الذي رأيته في هذه الصفحة.",
      s6WaSub: "محادثة فورية",
      s6WaTitle: "تواصل عبر واتساب",
      s6EmailSub: "استفسار أو طلب عرض سعر",
      s6TgSub: "قناة وسرعة رد",
      s6TgTitle: "تواصل عبر تليجرام",
      s6PadStatus: '<i class="fas fa-check-circle"></i> منصة الانطلاق جاهزة 🚀',
      footerSigLabel: "تصميم وتطوير:",
      footerSigName: '<span class="magic-wand">🪄</span> فريق فن الإعلان',
      footerCopyright: "منصة فـن للبرمجيات والأتمتة © 2026",
      backToTop: "العودة للأعلى",
      // Interactive Showcase Components
      phoneHint: "جرّب الضغط على تبويبات شاشة الجوال أعلاه",
      pViewTag: "متجر فلوتر الفوري",
      pItemTitle: "منظومة كلاود SaaS",
      pBuyBtn: "شراء فوري وتجربة الإشعار",
      pToast: "تمت إضافة الطلب واستدعاء API بنجاح!",
      pMetricFps: "معدل تحديث الإطارات الفعلي",
      pLatency: "زمن استجابة اللمس: 1.2ms",
      pSecTitle: "توثيق بيومتري مشفر",
      pSecStatus: "جلسة مؤمنة بالكامل 100%",
      pTab1: "المتجر",
      pTab2: "السرعة",
      pTab3: "الأمان",
      termDeployRes: "تم البناء في 142ms | نشر سحابي فوري في 8 مناطق حول العالم",
      termApiRes: "استجابة سريعة في 12ms | تم التحقق من 24 نقطة نهاية سحابية (200 OK)",
      termAuditRes: "فحص الأمان مكتمل: 0 ثغرات | مطابقة معايير OWASP و SSL A+",
      simBtnText: "محاكاة تدفق أمر حقيقي في الوقت الفعلي",
      simStatusReady: "النظام في وضع الاستعداد الدائم 24/7",
      simStep1: "1/3: التقاط رسالة واتساب وطلب شراء فوراً...",
      simStep2: "2/3: نموذج الذكاء الاصطناعي حلل الطلب وتأكد من توفر المخزون...",
      simStep3: "3/3: تم إنشاء الفاتورة وإرسال رابط الدفع وتحديث السحابة في 38ms! 🎉",
      estTag: "حاسبة تقدير المشروع الفورية",
      estTitle: "حدد متطلبات مشروعك واكتشف جدول التنفيذ والتقنيات المقترحة فوراً",
      estTypeLabel: "1. اختر نوع المشروع:",
      estType1Title: "تطبيق جوال فلوتر",
      estType1Sub: "iOS و Android بنسخة واحدة",
      estType2Title: "متجر إلكتروني ذكي",
      estType2Sub: "دفع فوري وشحن آلي",
      estType3Title: "منصة ويب أو SaaS",
      estType3Sub: "لوحات تحكم وأنظمة سحابية",
      estType4Title: "أتمتة وذكاء اصطناعي",
      estType4Sub: "ربط خدمات وروبوتات واتساب",
      estFeatLabel: "2. الميزات والإضافات المطلوبة:",
      estFeat1: "بوابات دفع (Apple Pay، مدى، فيزا)",
      estFeat2: "لوحة تحكم إدارية متقدمة",
      estFeat3: "أتمتة وروبوت واتساب ذكي",
      estFeat4: "نظام اشتراكات وفواتير دورية",
      estMetricTime: "المدة المتوقعة للإنجاز:",
      estMetricStack: "الحزمة البرمجية المقترحة:",
      estWaBtnText: "أرسل هذه المواصفات عبر واتساب",
      // AI Architect Component
      archBadge: "وكيل الذكاء الاصطناعي ومهندس الحلول (AI Engineer Agent)",
      archLiveResearchTag: "أبحاث الويب وحزم التقنية الحية المسترجعة (Live Tech Research)",
      modalAiTitle: "إعدادات وكيل الذكاء الاصطناعي (Gemini AI Agent)",
      modalAiDesc: "يعمل الوكيل تلقائياً بمحرك البحث الحي عن حزم البرمجيات والمعايير السحابية. يمكنك أيضاً ربط مفتاح <strong>Google Gemini API</strong> المباشر لتفعيل التفكير المعماري الفائق.",
      modalKeyLabel: "مفتاح Google Gemini API:",
      modalKeyHelp: 'يمكنك الحصول على مفتاح مجاني من <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener">Google AI Studio</a>.',
      modalBtnSave: "حفظ واختبار الاتصال",
      modalBtnClose: "إغلاق",
      archTitle: "صف فكرة مشروعك أو مشكلتك التقنية بكلماتك البسيطة، وسيتولى العقل الاصطناعي تحليل السياق وهندسة المعمارية والجدول الزمني فوراً",
      archChipsTitle: "نماذج سريعة للتجربة:",
      chipClinic: "تطبيق حجز عيادات طبية",
      chipStore: "متجر إلكتروني مع تابي وتمارا",
      chipRestaurant: "نظام مطعم وقائمة QR ذكية",
      chipAi: "أتمتة خدمة عملاء واتساب",
      archPlaceholder: "اكتب فكرتك أو تحدي عملك هنا.. مثلاً: «عندي فكرة تطبيق يربط بين المحامين والعملاء مع استشارات مرئية ودفع إلكتروني»...",
      archStatusReady: "المساعد المتخصص جاهز لتحليل متطلباتك",
      archStatusBusy: "جاري تحليل السياق وهندسة الحل البرمجي...",
      archBtnAnalyze: "هندسة الحل التقني 🪄",
      solDomainLabel: "القطاع والنموذج:",
      solTimelineLabel: "المدة المتوقعة للإنجاز:",
      solDiagnosisTag: "التشخيص البرمجي الذكي",
      solArchTitle: "المعمارية البرمجية المقترحة لحالتك:",
      solRoadmapTitle: "خطة ومراحل التنفيذ (Execution Roadmap):",
      solWaCta: "احجز جلسة استشارة تقنية مجانية مع هذا المخطط عبر واتساب",
      marketLearnFootnote: "تم تسجيل وتحليل هذا النمط تلقائياً في قاعدة بيانات أبحاث السوق البرمجي لتحسين دقة الاقتراحات مستقبلاً.",


    },
    en: {
      pageTitle: "فن البرمجية | شريكك التقني لتطوير التطبيقات والأنظمة السحابية والأتمتة",
      btnLabel: "عربي",
      btnTitle: "تبديل إلى العربية / Switch to Arabic",
      bubbleTag: '<i class="fas fa-microchip"></i> Fan Intelligent Platform',
      bubbleMsg: "Welcome! I am your AI code companion. Scroll down to see the world built piece by piece 👇",
      botLoader: "Loading 3D Model...",
      siteTitle: '<span class="title-highlight">Software</span>',
      navHome: "Home",
      navAbout: "About Us",
      navServices: "Services",
      navBlog: "Blog",
      navCta: "Request Project",
      heroChip: "Integrated Software Engineering System 2026",
      heroTitle: `We Don't Just Write Code..<br><span class="glow-cyan-text">We Engineer Living Software Systems</span>`,
      heroDesc: 'Ultra-fluid <strong>Flutter</strong> apps, high-conversion <strong>e-commerce stores</strong>, modern <strong>cloud platforms</strong>, and intelligent <strong>automation bots</strong> that free you from routine tasks.',
      capsule1: "Flutter Apps 60 FPS",
      capsule2: "Smart E-Commerce Stores",
      capsule3: "Modern Web Platforms",
      capsule4: "Intelligent Automation",
      valBadge: '<i class="fas fa-cube"></i> Sustainable Tech Partnership',
      valTitle: 'Engineering Apps & Enterprise Systems <br><span class="glow-gold-text">Crafting Your Product for Leadership & Growth</span>',
      valDesc: "We go beyond writing code: delivering a complete engineering ecosystem to architect, build, scale, and maintain your digital product from concept to launch and continuous expansion.",
      valLabel: "Whether your goal is:",
      valBullet1: '<i class="fas fa-circle-dot"></i> Launching a new app or platform and turning your vision into a complete digital product.',
      valBullet2: '<i class="fas fa-circle-dot"></i> Modernizing legacy systems and upgrading infrastructure to world-class standards.',
      valBullet3: '<i class="fas fa-circle-dot"></i> Overcoming speed bottlenecks, server stability, and UX friction.',
      valBullet4: '<i class="fas fa-circle-dot"></i> Auditing, refactoring, and securing mission-critical codebases with utmost professionalism.',
      valPill1: '<i class="fas fa-circle-check"></i> Enterprise App Engineering',
      valPill2: '<i class="fas fa-circle-check"></i> Scaling Digital Products',
      valPill3: '<i class="fas fa-circle-check"></i> Performance & UX Optimization',
      valPill4: '<i class="fas fa-circle-check"></i> System Resilience & Support',
      valCta: "Consult Our Tech Lead Now",
      valVideoTag: '<i class="fas fa-shield-halved"></i> System Architecture Methodology',
      valVideoSub: '<i class="fas fa-microchip"></i> World-Class Code Standards',
      s2Badge: '<i class="fab fa-flutter"></i> Mobile Engineering Lab',
      s2Title: 'Flutter Mobile Engineering <br><span class="glow-cyan-text">Native & Ultra-Smooth</span>',
      s2Desc: "We architect mobile experiences piece by piece: robust state architecture, fluid 60/120 FPS performance, and flawless parity across iOS and Android.",
      s2Spec1Desc: "Modular layers built for effortless long-term expansion",
      s2Spec2Desc: "Instant data sync and ultra-targeted push notifications",
      s2Spec3Title: "App Store & Play Store Readiness",
      s2Spec3Desc: "Full compliance with Apple and Google Store standards",
      s3Floater1Sub: "Mada & Apple Pay",
      s3Floater1Title: "100% Instant & Secure Checkout",
      s3Floater2Label: "Conversion Rate",
      s3Badge: '<i class="fas fa-store"></i> Store of the Future',
      s3Title: 'E-Commerce Platforms <br><span class="glow-purple-text">Attracting Buyers & Multiplying Revenue</span>',
      s3Desc: "We engineer lightning-fast digital storefronts with friction-free checkout flows designed to turn visitors into repeat buyers.",
      s3Spec1Title: "Payment & Installment Gateways",
      s3Spec1Desc: "Official integrations: Moyasar, Tabby, Tamara & PayPal",
      s3Spec2Title: "Automated Shipping Logistics",
      s3Spec2Desc: "Automated waybills, live tracking, and courier dispatch",
      s3Spec3Title: "Live Analytics & Sales Dashboard",
      s3Spec3Desc: "Real-time inventory levels, customer insights, and metrics",
      s4Badge: '<i class="fas fa-code"></i> Cloud Platforms',
      s4Title: 'Web Platforms & Apps <span class="glow-cyan-text">Engineering Your Digital Identity</span>',
      s4Desc: "Full-stack architecture powered by modern Next.js and React, delivering sub-second load times and flawless SEO rankings.",
      s4Card1Title: "Ultra-Fast Web Applications",
      s4Card1Desc: "Interactive admin portals, enterprise SaaS platforms, and role-based workflows.",
      s4Card2Title: "Peak Performance & Core Web Vitals",
      s4Card2Desc: "Optimized architecture ensuring top Google search rankings and perfect Lighthouse scores.",
      s4Card3Title: "Cloud Infrastructure & Ironclad Security",
      s4Card3Desc: "High-availability databases, encrypted auth, and scalable cloud microservices (Postgres, Node, Redis).",
      s5Badge: '<i class="fas fa-robot"></i> Automation & AI Matrix',
      s5Title: 'Intelligent Systems & AI Bots <br><span class="glow-emerald-text">Operating For You 24/7</span>',
      s5Desc: "We build autonomous integration workflows (Python, n8n, Webhooks, AI Agents) to link your systems, automate replies, invoices, and data sync without human friction.",
      s5Node1Title: "1. Real-Time Trigger Capture",
      s5Node1Desc: "(WhatsApp message, store purchase, cloud webhook)",
      s5Node2Title: "2. Tailored AI Processing",
      s5Node2Desc: "(Customer intent, order analysis, response synthesis)",
      s5Node3Title: "3. Execution & Instant Archiving",
      s5Node3Desc: "(Generate invoice, update inventory, alert team)",
      s6Badge: '<i class="fas fa-rocket"></i> Bot Dock & Readiness Station',
      s6Title: 'Ready to Turn Your Vision into <br><span class="glow-cyan-text">An Extraordinary Software Reality?</span>',
      s6Desc: "Let us craft your next software breakthrough with the exact precision, velocity, and craftsmanship you experienced here.",
      s6WaSub: "Instant Chat",
      s6WaTitle: "Chat on WhatsApp",
      s6EmailSub: "Inquiries & Quotations",
      s6TgSub: "Fast Response Channel",
      s6TgTitle: "Chat on Telegram",
      s6PadStatus: '<i class="fas fa-check-circle"></i> Launchpad Ready for Takeoff 🚀',
      footerSigLabel: "Engineered by:",
      footerSigName: '<span class="magic-wand">🪄</span> Fan Al-Elan Team',
      footerCopyright: "Fan Software & Automation Platform © 2026",
      backToTop: "Back to Top",
      // Interactive Showcase Components
      phoneHint: "Try tapping the tabs on the mobile screen above",
      pViewTag: "Instant Flutter Store",
      pItemTitle: "Enterprise Cloud SaaS",
      pBuyBtn: "Instant Buy & Trigger API",
      pToast: "Order processed & API triggered successfully!",
      pMetricFps: "Real-time Frame Refresh Rate",
      pLatency: "Touch Latency: 1.2ms",
      pSecTitle: "Encrypted Biometric Auth",
      pSecStatus: "Session 100% Secure & Verified",
      pTab1: "Store",
      pTab2: "Metrics",
      pTab3: "Security",
      termDeployRes: "Built in 142ms | Globally deployed across 8 edge regions",
      termApiRes: "Response time: 12ms | 24 API endpoints healthy (200 OK)",
      termAuditRes: "Security audit passed: 0 vulnerabilities | OWASP & SSL A+",
      simBtnText: "Simulate Real-Time Event Pipeline",
      simStatusReady: "System standby & operating 24/7",
      simStep1: "1/3: WhatsApp webhook captured real-time purchase...",
      simStep2: "2/3: AI engine analyzed customer intent & inventory...",
      simStep3: "3/3: Invoice generated & cloud state synchronized in 38ms! 🎉",
      estTag: "Instant Project Estimator",
      estTitle: "Select your requirements and calculate timeline & stack in seconds",
      estTypeLabel: "1. Select Project Type:",
      estType1Title: "Flutter Mobile App",
      estType1Sub: "Single codebase for iOS & Android",
      estType2Title: "Smart E-Commerce",
      estType2Sub: "Instant checkout & automated dispatch",
      estType3Title: "Web Platform or SaaS",
      estType3Sub: "Interactive admin dashboards & cloud APIs",
      estType4Title: "AI & Automation",
      estType4Sub: "Custom workflows & WhatsApp bots",
      estFeatLabel: "2. Key Features & Integrations:",
      estFeat1: "Payment Gateways (Apple Pay, Mada, Visa)",
      estFeat2: "Advanced Admin Control Panel",
      estFeat3: "AI WhatsApp Bot & Instant Messaging",
      estFeat4: "Subscriptions & Recurring Billing",
      estMetricTime: "Estimated Timeline:",
      estMetricStack: "Recommended Tech Stack:",
      estWaBtnText: "Send Specifications on WhatsApp",
      // AI Architect Component
      archBadge: "AI Engineer Agent & Systems Architect",
      archLiveResearchTag: "Live Web Tech Research & Verified Production Packages",
      modalAiTitle: "AI Engineer Agent Settings (Gemini AI)",
      modalAiDesc: "The agent automatically conducts live web searches for production packages. You can also connect your Google Gemini API key for deep architectural reasoning.",
      modalKeyLabel: "Google Gemini API Key:",
      modalKeyHelp: 'You can get a free key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener">Google AI Studio</a>.',
      modalBtnSave: "Save & Test Connection",
      modalBtnClose: "Close",
      archTitle: "Describe your software concept or technical challenge, and our specialized AI engine will engineer the architecture & roadmap in seconds",
      archChipsTitle: "Quick inspiration prompts:",
      chipClinic: "Medical Clinic Booking App",
      chipStore: "Smart Store with Tabby & Tamara",
      chipRestaurant: "Smart Restaurant & QR Menu",
      chipAi: "WhatsApp Customer AI Bot",
      archPlaceholder: "Describe your project or business idea here.. e.g.: 'A mobile marketplace connecting lawyers with clients with video consults and online payments'...",
      archStatusReady: "Specialized architect ready to diagnose your project",
      archStatusBusy: "Analyzing business context & synthesizing architecture...",
      archBtnAnalyze: "Engineer Technical Solution 🪄",
      solDomainLabel: "Domain & Model:",
      solTimelineLabel: "Estimated Timeline:",
      solDiagnosisTag: "Intelligent Software Diagnosis",
      solArchTitle: "Proposed Architectural Blueprint:",
      solRoadmapTitle: "Execution Roadmap & Phases:",
      solWaCta: "Schedule a Free Technical Consultation with this Blueprint via WhatsApp",
      marketLearnFootnote: "This consultation pattern was automatically indexed in our software market intelligence database for future precision.",


    }
  };

  function applyLanguage(lang, animated = true) {
    const data = i18nContent[lang] || i18nContent.ar;
    
    // Set document root attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-en', lang === 'en');
    document.body.classList.toggle('lang-ar', lang === 'ar');
    document.title = data.pageTitle;
    const archInp = document.getElementById('archPromptInput');
    if (archInp && data.archPlaceholder) archInp.placeholder = data.archPlaceholder;
    localStorage.setItem('fan_lang', lang);

    // 1. Update Lang Toggle Buttons
    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
      const labelEl = btn.querySelector('.lang-text');
      if (labelEl) labelEl.textContent = data.btnLabel;
      btn.setAttribute('title', data.btnTitle);
      
      if (animated && typeof gsap !== 'undefined') {
        gsap.fromTo(btn, 
          { scale: 0.82, rotate: lang === 'en' ? 15 : -15 }, 
          { scale: 1, rotate: 0, duration: 0.45, ease: 'back.out(2.5)' }
        );
      }
    });

    // 2. Translate all tagged elements with [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (data[key] !== undefined) {
        if (data[key].includes('<')) {
          el.innerHTML = data[key];
        } else {
          el.textContent = data[key];
        }
      }
    });

    // 3. Translate tooltips with [data-i18n-title]
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (data[key] !== undefined) {
        el.setAttribute('title', data[key]);
      }
    });

    // 4. Update Rotating Hero Chip immediately to current index
    const chipText = document.getElementById('heroChipText');
    if (chipText) {
      const msgs = heroRotatingMessages[lang] || heroRotatingMessages.ar;
      chipText.textContent = msgs[currentChipIndex % msgs.length];
    }

    // 5. Update Estimator if available
    if (typeof updateEstimator === 'function') updateEstimator();
  }

  
  // =========================================================================
  // 12. ADVANCED INTERACTIVE SHOWCASES CONTROLLER
  // =========================================================================

  // 12.1 Interactive Phone Simulator Controller (Scene 2)
  const phoneTabs = document.querySelectorAll('.p-tab');
  const phoneViews = document.querySelectorAll('.phone-view');
  const phoneBuyBtn = document.getElementById('phoneBuyBtn');
  const phoneToast = document.getElementById('phoneToast');
  const phoneCartCount = document.getElementById('phoneCartCount');
  let cartItems = 0;

  phoneTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      phoneTabs.forEach(t => t.classList.remove('active'));
      phoneViews.forEach(v => v.classList.remove('active'));

      tab.classList.add('active');
      const targetView = document.getElementById(tab.getAttribute('data-view'));
      if (targetView) targetView.classList.add('active');
    });
  });

  if (phoneBuyBtn) {
    phoneBuyBtn.addEventListener('click', () => {
      cartItems++;
      if (phoneCartCount) phoneCartCount.textContent = cartItems;
      if (phoneToast) {
        phoneToast.classList.add('show');
        setTimeout(() => phoneToast.classList.remove('show'), 2400);
      }
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(phoneBuyBtn, { scale: 0.92 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
      }
    });
  }


  // 12.2 Interactive Dev Terminal Controller (Scene 4)
  const termBtns = document.querySelectorAll('.term-btn');
  const termCmd = document.getElementById('termCmd');
  const termRes = document.getElementById('termRes');

  const termCommands = {
    deploy: {
      cmd: 'npm run deploy --fast-edge',
      resKey: 'termDeployRes'
    },
    api: {
      cmd: 'curl -I https://api.fan-barmajiah.com/v1/health',
      resKey: 'termApiRes'
    },
    audit: {
      cmd: 'npm audit --audit-level=high',
      resKey: 'termAuditRes'
    }
  };

  termBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      termBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cmdKey = btn.getAttribute('data-cmd');
      const data = termCommands[cmdKey];
      if (data && termCmd && termRes) {
        const lang = localStorage.getItem('fan_lang') || 'ar';
        const localizedRes = (i18nContent[lang] && i18nContent[lang][data.resKey]) || i18nContent.ar[data.resKey];
        
        termCmd.textContent = data.cmd;
        termRes.innerHTML = `<span class="text-green">✔</span> ${localizedRes}`;
        
        if (typeof gsap !== 'undefined') {
          gsap.fromTo('#termScreen', { opacity: 0.4, y: 3 }, { opacity: 1, y: 0, duration: 0.25 });
        }
      }
    });
  });


  // 12.3 Interactive Automation Pipeline Flow Simulator (Scene 5)
  const simulateFlowBtn = document.getElementById('simulateFlowBtn');
  const simStatusText = document.getElementById('simStatusText');
  const simStatusPill = document.getElementById('simStatusPill');
  let isSimulating = false;

  if (simulateFlowBtn) {
    simulateFlowBtn.addEventListener('click', () => {
      if (isSimulating) return;
      isSimulating = true;
      const lang = localStorage.getItem('fan_lang') || 'ar';
      const dict = i18nContent[lang] || i18nContent.ar;

      simulateFlowBtn.style.pointerEvents = 'none';
      if (simStatusPill) simStatusPill.style.borderColor = 'var(--cyan)';

      // Step 1: Capture
      simStatusText.textContent = dict.simStep1;
      const n1 = document.querySelector('.pipeline-node.node-1');
      if (n1 && typeof gsap !== 'undefined') {
        gsap.to(n1, { scale: 1.05, boxShadow: '0 0 25px rgba(0, 240, 255, 0.6)', duration: 0.4 });
      }

      // Step 2: AI Process after 1.2s
      setTimeout(() => {
        simStatusText.textContent = dict.simStep2;
        const n2 = document.querySelector('.pipeline-node.node-2');
        if (n1) gsap.to(n1, { scale: 1, boxShadow: 'none', duration: 0.3 });
        if (n2 && typeof gsap !== 'undefined') {
          gsap.to(n2, { scale: 1.05, boxShadow: '0 0 25px rgba(147, 51, 234, 0.6)', duration: 0.4 });
        }
      }, 1200);

      // Step 3: Execution after 2.4s
      setTimeout(() => {
        simStatusText.textContent = dict.simStep3;
        const n2 = document.querySelector('.pipeline-node.node-2');
        const n3 = document.querySelector('.pipeline-node.node-3');
        if (n2) gsap.to(n2, { scale: 1, boxShadow: 'none', duration: 0.3 });
        if (n3 && typeof gsap !== 'undefined') {
          gsap.to(n3, { scale: 1.05, boxShadow: '0 0 25px rgba(16, 185, 129, 0.7)', duration: 0.4 });
        }
      }, 2400);

      // Reset after 4.5s
      setTimeout(() => {
        const n3 = document.querySelector('.pipeline-node.node-3');
        if (n3) gsap.to(n3, { scale: 1, boxShadow: 'none', duration: 0.4 });
        simStatusText.textContent = dict.simStatusReady;
        if (simStatusPill) simStatusPill.style.borderColor = 'rgba(255, 255, 255, 0.12)';
        simulateFlowBtn.style.pointerEvents = 'auto';
        isSimulating = false;
      }, 4500);
    });
  }


  // 12.4 Interactive Project Scope & Cost Estimator Controller (Scene 6)
  const estChips = document.querySelectorAll('.est-chip');
  const featLabels = document.querySelectorAll('.feat-box-label');
  const estTimelineOutput = document.getElementById('estTimelineOutput');
  const estStackOutput = document.getElementById('estStackOutput');
  const estWaBtn = document.getElementById('estWaBtn');

  function updateEstimator() {
    const activeChip = document.querySelector('.est-chip.active');
    if (!activeChip) return;

    const lang = localStorage.getItem('fan_lang') || 'ar';
    const timeline = (lang === 'en') ? activeChip.getAttribute('data-timeline-en') : activeChip.getAttribute('data-timeline-ar');
    const stack = activeChip.getAttribute('data-stack');
    const typeTitle = activeChip.querySelector('strong')?.textContent || '';

    if (estTimelineOutput) estTimelineOutput.textContent = timeline;
    if (estStackOutput) estStackOutput.textContent = stack;

    // Collect selected features
    const selectedFeats = [];
    featLabels.forEach(lbl => {
      const input = lbl.querySelector('input');
      if (input && input.checked) {
        selectedFeats.push(lang === 'en' ? input.getAttribute('data-en') : input.value);
      }
    });

    // Build WhatsApp message
    if (estWaBtn) {
      const greeting = (lang === 'en') 
        ? `Hello Fan Al-Barmajiah, I estimated my project on your website:%0A- Project: ${typeTitle}%0A- Estimated Timeline: ${timeline}%0A- Features: ${selectedFeats.join(', ')}%0A- Stack: ${stack}%0AI would like to request an official quotation.`
        : `مرحباً فن البرمجية، قمت بتقدير مواصفات مشروعي عبر موقعكم:%0A- نوع المشروع: ${typeTitle}%0A- المدة التقديرية: ${timeline}%0A- الميزات المختارة: ${selectedFeats.join('، ')}%0A- الحزمة البرمجية: ${stack}%0Aأرغب في الحصول على عرض سعر وتفاصيل البدء.`;
      
      estWaBtn.href = `https://wa.me/?text=${greeting}`;
    }
  }

  estChips.forEach(chip => {
    chip.addEventListener('click', () => {
      estChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      updateEstimator();
    });
  });

  featLabels.forEach(lbl => {
    lbl.addEventListener('click', () => {
      const input = lbl.querySelector('input');
      if (input) {
        lbl.classList.toggle('active', input.checked);
        updateEstimator();
      }
    });
  });

  // Initial estimator calculation
  updateEstimator();


  // 12.5 Magnetic Button Physics on Primary CTAs
  const magneticElements = document.querySelectorAll('.liquid-glass-btn, .btn-primary-consult, .primary-action, .estimator-wa-btn');
  if (window.innerWidth > 850 && typeof gsap !== 'undefined') {
    magneticElements.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: relX * 0.22, y: relY * 0.22, duration: 0.3, ease: 'power2.out' });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.35)' });
      });
    });
  }

  // =========================================================================
    // =========================================================================
  // 13. SPECIALIZED AI SOFTWARE & SOLUTIONS ARCHITECT CONTROLLER
  // =========================================================================
  const archPromptInput = document.getElementById('archPromptInput');
  const archGenerateBtn = document.getElementById('archGenerateBtn');
  const archStatusText = document.getElementById('archStatusText');
  const archOutput = document.getElementById('archOutput');
  const archOfftopicBox = document.getElementById('archOfftopicBox');
  const archOfftopicMsg = document.getElementById('archOfftopicMsg');
  const archSolutionBox = document.getElementById('archSolutionBox');

  const solDomain = document.getElementById('solDomain');
  const solTimeline = document.getElementById('solTimeline');
  const solDiagnosis = document.getElementById('solDiagnosis');
  const solLayersGrid = document.getElementById('solLayersGrid');
  const solRoadmapGrid = document.getElementById('solRoadmapGrid');
  const solRecommendation = document.getElementById('solRecommendation');
  const solWaBtn = document.getElementById('solWaBtn');
  const quickPromptChips = document.querySelectorAll('.quick-prompt-chip');

  // Live Research & AI Agent Elements
  const liveResearchBox = document.getElementById('liveResearchBox');
  const liveResearchItems = document.getElementById('liveResearchItems');
  const aiAgentSettingsBtn = document.getElementById('aiAgentSettingsBtn');
  const aiAgentStatusPill = document.getElementById('aiAgentStatusPill');
  const aiConfigModalOverlay = document.getElementById('aiConfigModalOverlay');
  const aiConfigModalClose = document.getElementById('aiConfigModalClose');
  const btnCancelAiConfig = document.getElementById('btnCancelAiConfig');
  const btnSaveAiConfig = document.getElementById('btnSaveAiConfig');
  const geminiApiKeyInput = document.getElementById('geminiApiKeyInput');
  const toggleKeyVisibility = document.getElementById('toggleKeyVisibility');
  const configStatusAlert = document.getElementById('configStatusAlert');

  // Check AI Agent Configuration on Startup
  async function checkAiAgentConfig() {
    try {
      const res = await fetch('/api/ai-config');
      const cfg = await res.json();
      if (cfg && cfg.success) {
        if (cfg.hasGeminiKey) {
          if (aiAgentStatusPill) aiAgentStatusPill.innerHTML = 'Gemini 2.0 Flash Active ⚡';
          if (geminiApiKeyInput) geminiApiKeyInput.placeholder = cfg.maskedKey || 'AIzaSy... (Connected)';
        } else {
          if (aiAgentStatusPill) aiAgentStatusPill.innerHTML = 'Live Web Grounded 🌐';
        }
      }
    } catch (e) {
      console.warn('Could not check ai-config:', e);
    }
  }
  checkAiAgentConfig();

  // Modal Triggers
  if (aiAgentSettingsBtn && aiConfigModalOverlay) {
    aiAgentSettingsBtn.addEventListener('click', () => {
      aiConfigModalOverlay.style.display = 'flex';
      if (configStatusAlert) configStatusAlert.style.display = 'none';
    });
  }

  function closeAiConfigModal() {
    if (aiConfigModalOverlay) aiConfigModalOverlay.style.display = 'none';
  }
  if (aiConfigModalClose) aiConfigModalClose.addEventListener('click', closeAiConfigModal);
  if (btnCancelAiConfig) btnCancelAiConfig.addEventListener('click', closeAiConfigModal);
  if (aiConfigModalOverlay) {
    aiConfigModalOverlay.addEventListener('click', (e) => {
      if (e.target === aiConfigModalOverlay) closeAiConfigModal();
    });
  }

  // Toggle API key visibility
  if (toggleKeyVisibility && geminiApiKeyInput) {
    toggleKeyVisibility.addEventListener('click', () => {
      const isPass = geminiApiKeyInput.type === 'password';
      geminiApiKeyInput.type = isPass ? 'text' : 'password';
      toggleKeyVisibility.innerHTML = isPass ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
    });
  }

  // Save & Test Gemini Key
  if (btnSaveAiConfig && geminiApiKeyInput) {
    btnSaveAiConfig.addEventListener('click', async () => {
      const rawKey = geminiApiKeyInput.value.trim();
      btnSaveAiConfig.disabled = true;
      btnSaveAiConfig.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> جاري الفحص...';
      
      try {
        const res = await fetch('/api/ai-config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ gemini_api_key: rawKey })
        });
        const data = await res.json();
        if (configStatusAlert) {
          configStatusAlert.style.display = 'block';
          configStatusAlert.className = 'config-status-alert ' + (data.isValid ? 'success' : 'error');
          configStatusAlert.innerHTML = (data.isValid ? '<i class="fas fa-check-circle"></i> ' : '<i class="fas fa-triangle-exclamation"></i> ') + data.message;
        }
        if (data.isValid) {
          checkAiAgentConfig();
          setTimeout(closeAiConfigModal, 1800);
        }
      } catch (e) {
        if (configStatusAlert) {
          configStatusAlert.style.display = 'block';
          configStatusAlert.className = 'config-status-alert error';
          configStatusAlert.textContent = 'حدث خطأ في الاتصال بالخادم: ' + e.message;
        }
      } finally {
        btnSaveAiConfig.disabled = false;
        btnSaveAiConfig.innerHTML = '<i class="fas fa-check"></i> حفظ واختبار الاتصال';
      }
    });
  }

  // Quick Chips Click Event
  quickPromptChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const lang = localStorage.getItem('fan_lang') || 'ar';
      const promptText = (lang === 'en') ? chip.getAttribute('data-prompt-en') : chip.getAttribute('data-prompt-ar');
      if (archPromptInput && promptText) {
        archPromptInput.value = promptText;
        triggerArchitectAnalysis();
      }
    });
  });

  if (archGenerateBtn) {
    archGenerateBtn.addEventListener('click', () => {
      triggerArchitectAnalysis();
    });
  }

  async function triggerArchitectAnalysis() {
    if (!archPromptInput) return;
    const prompt = archPromptInput.value.trim();
    const lang = localStorage.getItem('fan_lang') || 'ar';
    const dict = i18nContent[lang] || i18nContent.ar;

    if (!prompt) {
      archPromptInput.focus();
      return;
    }

    // Set Loading State
    archGenerateBtn.disabled = true;
    archGenerateBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> <span>' + (lang === 'en' ? 'Searching & Engineering...' : 'جاري البحث الحي والهندسة...') + '</span>';
    if (archStatusText) archStatusText.textContent = lang === 'en' ? 'Performing live tech research and analyzing architecture...' : 'جاري البحث في حزم التقنية العالمية وهندسة المعمارية...';

    try {
      const response = await fetch('/api/ai-architect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, lang })
      });

      const data = await response.json();
      renderArchitectResult(data, lang);
    } catch (err) {
      console.error('AI Architect request failed:', err);
      if (archStatusText) archStatusText.textContent = dict.archStatusReady;
    } finally {
      archGenerateBtn.disabled = false;
      archGenerateBtn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> <span>' + dict.archBtnAnalyze + '</span>';
      if (archStatusText) archStatusText.textContent = dict.archStatusReady;
    }
  }

  function renderArchitectResult(data, lang) {
    if (!archOutput) return;
    archOutput.style.display = 'block';

    if (data.isOffTopic) {
      if (archOfftopicBox) archOfftopicBox.style.display = 'flex';
      if (archSolutionBox) archSolutionBox.style.display = 'none';
      if (archOfftopicMsg) archOfftopicMsg.textContent = data.message;
      return;
    }

    // On-topic Solution
    if (archOfftopicBox) archOfftopicBox.style.display = 'none';
    if (archSolutionBox) archSolutionBox.style.display = 'block';

    if (solDomain) solDomain.textContent = data.domain;
    if (solTimeline) solTimeline.textContent = data.totalWeeks;
    if (solDiagnosis) solDiagnosis.textContent = data.diagnosis;
    if (solRecommendation) solRecommendation.innerHTML = data.recommendation;
    if (solWaBtn) solWaBtn.href = `https://wa.me/?text=${data.whatsappBrief}`;

    // Render Live Research Findings (NPM Verified packages & RFC standards)
    if (liveResearchBox && liveResearchItems) {
      const pkgs = data.liveResearch?.verifiedPackages || [];
      const stds = data.liveResearch?.standardsInspected || [];
      if (pkgs.length > 0 || stds.length > 0) {
        liveResearchBox.style.display = 'block';
        let pillsHtml = '';
        pkgs.forEach(p => {
          pillsHtml += `<a href="${p.link}" target="_blank" rel="noopener" class="research-pkg-pill" title="${p.description}">
            <i class="fab fa-npm text-cyan"></i>
            <span>${p.name}</span>
            <span class="research-pkg-ver">v${p.version}</span>
          </a>`;
        });
        stds.forEach(s => {
          pillsHtml += `<span class="research-pkg-pill"><i class="fas fa-shield-halved text-cyan"></i> ${s}</span>`;
        });
        liveResearchItems.innerHTML = pillsHtml;
      } else {
        liveResearchBox.style.display = 'none';
      }
    }

    // Render Architecture Layers
    if (solLayersGrid && Array.isArray(data.architecture)) {
      solLayersGrid.innerHTML = data.architecture.map(layer => `
        <div class="arch-layer-card glass-element">
          <span class="layer-badge">${layer.layer}</span>
          <div class="layer-tech">${layer.tech}</div>
          <div class="layer-reason">${layer.reason}</div>
        </div>
      `).join('');
    }

    // Render Roadmap Steps
    if (solRoadmapGrid && Array.isArray(data.roadmap)) {
      solRoadmapGrid.innerHTML = data.roadmap.map(step => `
        <div class="roadmap-step-pill">
          <span>${step.phase}</span>
          <span class="step-weeks">${step.weeks}</span>
        </div>
      `).join('');
    }

    if (typeof gsap !== 'undefined') {
      gsap.fromTo('#archSolutionBox', 
        { opacity: 0, y: 15 }, 
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      );
    }
  }



  // Initialize saved language or default to Arabic
  const savedLang = localStorage.getItem('fan_lang') || 'ar';
  applyLanguage(savedLang, false);
  initHeroChipRotation();

  // Bind click event to all language buttons
  document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = localStorage.getItem('fan_lang') || 'ar';
      const target = (current === 'ar') ? 'en' : 'ar';
      applyLanguage(target, true);
    });
  });
});
