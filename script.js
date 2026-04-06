// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis Smooth Scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Hero Initial Animation
const heroTl = gsap.timeline();

heroTl.from('.nav-links a, .logo, .btn-register', {
    y: -20,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out',
    delay: 0.2
})
.from('.fade-up', {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out'
}, "-=0.6")
.from('.title-anim', {
    scale: 1.05,
    duration: 1.5,
    ease: 'power2.out'
}, "-=1");

// High-Performance Parallax Backgrounds using y translation
gsap.utils.toArray('.parallax-bg').forEach((bg, i) => {
    gsap.to(bg, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: bg.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
});

// Fade Up Elements on Scroll
gsap.utils.toArray('.fade-up-scroll').forEach(element => {
    gsap.from(element, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: element,
            start: "top 85%", 
            toggleActions: "play none none reverse"
        }
    });
});

// Card staggering in Destinations
gsap.from('.glass-card', {
    y: 50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: '.destinations-grid',
        start: "top 80%",
        toggleActions: "play none none reverse"
    }
});

// Nav Scroll Logic
ScrollTrigger.create({
    start: "top -100px",
    end: 99999,
    toggleClass: {className: 'hidden', targets: '.glass-nav'}
});

ScrollTrigger.create({
    start: "top -300px",
    end: 99999,
    toggleClass: {className: 'visible', targets: '.side-nav'}
});

// ScrollSpy Logic for Red Navigation Dots
const sections = document.querySelectorAll('section');
const navDots = document.querySelectorAll('.side-nav a.dot');

sections.forEach((section, i) => {
    ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onToggle: self => {
            if (self.isActive && navDots[i]) {
                navDots.forEach(dot => dot.classList.remove('active'));
                navDots[i].classList.add('active');
            }
        }
    });
});

// Smooth anchor scrolling using Lenis to fix dead anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId !== '#') {
            lenis.scrollTo(targetId, {
                offset: 0,
                duration: 1.2
            });
        }
    });
});

// Contact Form Logic
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = "Message Sent ✓";
        btn.style.backgroundColor = "#ff3333";
        btn.style.color = "#fff";
        btn.style.borderColor = "#ff3333";
        
        contactForm.reset();
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = "";
            btn.style.color = "";
            btn.style.borderColor = "";
        }, 3000);
    });
}
