// app.js - BEFIT Expanded Logic

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Custom Crosshair Cursor Logic
    const cursor = document.querySelector('.crosshair-cursor');
    if (window.innerWidth > 1024 && cursor) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });
        });
        
        // Spin crosshair slightly on click
        document.addEventListener('mousedown', () => {
            gsap.to(cursor, { rotation: 45, duration: 0.2 });
        });
        document.addEventListener('mouseup', () => {
            gsap.to(cursor, { rotation: 0, duration: 0.2 });
        });
    }

    // 2. Aggressive Hero Entrance Sequence
    const heroTl = gsap.timeline();
    
    heroTl.from(".hero-text", {
        y: "120%",
        skewY: 8,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.out"
    })
    .from(".hero-slide-up", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
    }, "-=0.8");

    // 3. Hero Parallax
    gsap.to(".hero-img", {
        yPercent: 20,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // 4. Marquee Speed Manipulation (Speeds up on scroll)
    gsap.to(".marquee-content", {
        xPercent: -20,
        ease: "none",
        scrollTrigger: {
            trigger: ".marquee-container",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5 
        }
    });

    // 5. Global Section Reveals
    gsap.utils.toArray('.reveal-el').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    });

    // 6. Pricing Plans Aggressive Drop
    gsap.from(".plan-card", {
        scrollTrigger: {
            trigger: "#plans",
            start: "top 75%",
        },
        y: 100,
        opacity: 0,
        rotation: 3, 
        duration: 0.8,
        stagger: 0.2,
        ease: "power4.out",
        onComplete: function() {
            gsap.to(".plan-card", { rotation: 0, duration: 0.2 });
        }
    });

    // 7. Sticky Nav Border Logic
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.nav-container');
        if (window.scrollY > 50) {
            nav.classList.add('shadow-[0_4px_30px_rgba(204,255,0,0.1)]');
            nav.classList.replace('border-zinc-800', 'border-neon/30');
        } else {
            nav.classList.remove('shadow-[0_4px_30px_rgba(204,255,0,0.1)]');
            nav.classList.replace('border-neon/30', 'border-zinc-800');
        }
    });
});
