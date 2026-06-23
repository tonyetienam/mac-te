// ─── RENDER PROJECTS ───
const projectsBody = document.getElementById('projectsTableBody');
if (projectsBody) {
    const projectsData = [
        { sn: '01', title: 'Outstanding electrical works', client: 'Lagos Hyatt Hotel, Ikeja, Lagos', year: '2024' },
        { sn: '02', title: 'Connection of diesel tank', client: 'Lagos Hyatt Hotel, Ikeja, Lagos', year: '2024' },
        { sn: '03', title: 'Termination of electrical panels', client: 'Lagos Hyatt Hotel, Ikeja, Lagos', year: '2024' },
        { sn: '04', title: 'Maintenance: Phase failure rectification', client: 'Centre for Integrated Health Programme, Ikeja, Lagos', year: '2024' },
        { sn: '05', title: 'Installation of electrical change-over system', client: 'Centre for Integrated Health Programme, Ikeja, Lagos', year: '2024' },
        { sn: '06', title: 'Installation of special light fittings', client: 'Julius Berger Nigeria, Victoria Island, Lagos', year: '2024' },
        { sn: '07', title: 'Fabrication and Installation of Permanent Scaffolding', client: 'Lagos Hyatt Hotel, Ikeja, Lagos', year: '2024' }
    ];
    projectsData.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="project-sn">${p.sn}</td>
            <td class="project-title">${p.title}</td>
            <td class="project-client">${p.client}</td>
            <td class="project-year">${p.year}</td>
        `;
        projectsBody.appendChild(row);
    });
}

// ─── CAROUSEL & LIGHTBOX LOGIC ───
const track = document.getElementById('carouselTrack');
if (track) {
    const galleryData = [
        { label: 'Control Panel', color: '#e8edf5' },
        { label: 'Electrical Wiring', color: '#dce5f0' },
        { label: 'PLC System', color: '#e5eaf3' },
        { label: 'Busbar System', color: '#eef2f8' },
        { label: 'Breaker Installation', color: '#e2e9f3' },
        { label: 'Crystal Lighting', color: '#eaf0f7' },
        { label: 'Transformer Install', color: '#e8edf5' },
        { label: 'Scaffolding Work', color: '#dce5f0' }
    ];
    const imageUrls = [
        'gallery-1.jpg', 'gallery-2.jpg', 'gallery-3.jpg', 'gallery-4.jpg',
        'gallery-5.jpg', 'gallery-6.jpg', 'gallery-7.jpg', 'gallery-8.jpg'
    ];

    let currentSlide = 0;
    let autoSlideInterval;
    let isLightboxOpen = false;

    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    galleryData.forEach((item, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.innerHTML = `
            <img src="${imageUrls[index]}" alt="${item.label}" loading="lazy" />
            <span class="label">${item.label}</span>
        `;
        slide.addEventListener('click', () => openLightbox(index));
        track.appendChild(slide);

        const dot = document.createElement('button');
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        if(index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const totalSlides = galleryData.length;
    const dots = document.querySelectorAll('.carousel-dots button');

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentSlide = index;
        const offset = -currentSlide * 100;
        track.style.transform = `translateX(${offset}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    function startAutoSlide() {
        if(autoSlideInterval) clearInterval(autoSlideInterval);
        if(!isLightboxOpen) autoSlideInterval = setInterval(nextSlide, 3000);
    }
    function stopAutoSlide() { clearInterval(autoSlideInterval); }

    prevBtn.addEventListener('click', () => { stopAutoSlide(); prevSlide(); startAutoSlide(); });
    nextBtn.addEventListener('click', () => { stopAutoSlide(); nextSlide(); startAutoSlide(); });
    const carouselContainer = document.querySelector('.carousel-container');
    if(carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopAutoSlide);
        carouselContainer.addEventListener('mouseleave', startAutoSlide);
    }
    startAutoSlide();

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lbPrevBtn = document.getElementById('lbPrevBtn');
    const lbNextBtn = document.getElementById('lbNextBtn');
    let lightboxAutoSlideInterval;

    function openLightbox(index) {
        isLightboxOpen = true;
        stopAutoSlide();
        currentSlide = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        clearInterval(lightboxAutoSlideInterval);
        lightboxAutoSlideInterval = setInterval(() => { nextSlide(); updateLightboxImage(); }, 3000);
    }

    function updateLightboxImage() { lightboxImg.src = imageUrls[currentSlide]; }

    function closeLightbox() {
        isLightboxOpen = false;
        clearInterval(lightboxAutoSlideInterval);
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        goToSlide(currentSlide);
        startAutoSlide();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
        if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && isLightboxOpen) {
            clearInterval(lightboxAutoSlideInterval);
            if(e.key === 'ArrowRight') nextSlide(); else prevSlide();
            updateLightboxImage();
            lightboxAutoSlideInterval = setInterval(() => { nextSlide(); updateLightboxImage(); }, 3000);
        }
    });

    lbNextBtn.addEventListener('click', (e) => { e.stopPropagation(); clearInterval(lightboxAutoSlideInterval); nextSlide(); updateLightboxImage(); lightboxAutoSlideInterval = setInterval(() => { nextSlide(); updateLightboxImage(); }, 3000); });
    lbPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); clearInterval(lightboxAutoSlideInterval); prevSlide(); updateLightboxImage(); lightboxAutoSlideInterval = setInterval(() => { nextSlide(); updateLightboxImage(); }, 3000); });
}

// ─── PARTICLE NETWORK BACKGROUND ENGINE ───
const canvas = document.getElementById('bgCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    function resizeCanvas() {
        const hero = document.querySelector('.hero');
        if(!hero) return;
        width = hero.clientWidth; height = hero.clientHeight;
        canvas.width = width; canvas.height = height;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    const particleCount = 70;
    const particleArray = [];
    class Particle {
        constructor() {
            this.x = Math.random() * width; this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.8; this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1;
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'; ctx.fill();
        }
    }
    for (let i = 0; i < particleCount; i++) particleArray.push(new Particle());
    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particleArray.length; i++) {
            particleArray[i].update(); particleArray[i].draw();
            for (let j = i; j < particleArray.length; j++) {
                const dx = particleArray[i].x - particleArray[j].x;
                const dy = particleArray[i].y - particleArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 - distance / 800})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particleArray[i].x, particleArray[i].y);
                    ctx.lineTo(particleArray[j].x, particleArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if(hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });
}

// ─── SCROLL REVEAL ───
const fadeEls = document.querySelectorAll('.fade-up');
if(fadeEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    fadeEls.forEach(el => observer.observe(el));
}

// ─── CONTACT FORM ───
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                contactForm.reset();
            }, 2000);
        }, 1500);
    });
}

// ─── CAREER FORM ───
const careerForm = document.getElementById('careerForm');
if(careerForm) {
    careerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = careerForm.querySelector('.btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Application Sent!';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                careerForm.reset();
            }, 3000);
        }, 2500);
    });
}