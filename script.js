
        // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
        
        hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
        });

        // Sticky Navbar
const navbar = document.querySelector(".navbar");

let lastScrollTop = 0;

window.addEventListener("scroll", () => {
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop && currentScroll > 100) {
        navbar.classList.add("hide");
    } else {
        navbar.classList.remove("hide");
    }

    navbar.classList.toggle("scrolled", currentScroll > 24);

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const loader = document.getElementById('page-loader');
    window.addEventListener('load', () => {
        if (!loader) return;
        if (prefersReducedMotion) {
            loader.classList.add('is-done');
            return;
        }
        setTimeout(() => loader.classList.add('is-done'), 650);
    });
    setTimeout(() => loader && loader.classList.add('is-done'), 2800);

    const progressBar = document.querySelector('.scroll-progress span');
    const updateProgress = () => {
        if (!progressBar) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const value = max > 0 ? (window.scrollY / max) * 100 : 0;
        progressBar.style.width = `${value}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const ring = document.getElementById('pointer-ring');
    const dot = document.getElementById('pointer-dot');
    if (isFinePointer && !prefersReducedMotion && ring && dot) {
        document.body.classList.add('has-custom-pointer');
        let x = 0, y = 0, rx = 0, ry = 0;
        window.addEventListener('mousemove', (e) => {
            x = e.clientX;
            y = e.clientY;
            dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        });
        const follow = () => {
            rx += (x - rx) * 0.18;
            ry += (y - ry) * 0.18;
            ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
            requestAnimationFrame(follow);
        };
        follow();
        document.querySelectorAll('a, button, .gallery-item, .service-card, .hamburger').forEach((el) => {
            el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
            el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
        });
    }

    if (!prefersReducedMotion && isFinePointer) {
        document.querySelectorAll('.magnetic').forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const mx = e.clientX - rect.left - rect.width / 2;
                const my = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${mx * 0.18}px, ${my * 0.22}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });

        document.querySelectorAll('.tilt-card').forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5;
                const py = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // Animated Counter — eased (ease-out-cubic) rather than linear, for a calmer finish
    function animateCounter(element) {
        const rawTarget = element.getAttribute('data-target');
        const isPercent = rawTarget.includes('%');
        const target = parseInt(rawTarget, 10);
        const suffix = isPercent ? '%' : '+';

        if (prefersReducedMotion) {
            element.textContent = target + suffix;
            return;
        }

        const duration = 1600;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            element.textContent = (progress >= 1 ? target : current) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate counters when stats section is visible
                if (entry.target.classList.contains('stat-item')) {
                    const counter = entry.target.querySelector('.stat-number');
                    if (counter && counter.textContent === '0') {
                        animateCounter(counter);
                    }
                }
            }
        });
    }, observerOptions);

    // Observe stat items, value items, and every fade-in reveal target
    document.querySelectorAll('.stat-item, .value-item, .fade-in').forEach(item => {
        observer.observe(item);
    });

    // Scroll-spy: highlight the nav link for the section currently in view
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const spySections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (spySections.length) {
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = `#${entry.target.id}`;
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === id);
                    });
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

        spySections.forEach(section => spyObserver.observe(section));
    }

    // Testimonial Slider
    let currentSlide = 0;
const testimonialSlides = document.querySelectorAll('.testimonial-card');
const testimonialTrack = document.querySelector('.testimonials-track');

// Hero Slider
const heroSlides = document.querySelectorAll('.hero-container');
const heroTrack = document.querySelector('.hero-track');
    const dots = document.querySelectorAll('.dot');

function createSlider(trackSelector, slideSelector, dotSelector) {

    let current = 0;

    const track = document.querySelector(trackSelector);
    const slides = document.querySelectorAll(slideSelector);
    const dots = document.querySelectorAll(dotSelector);

    function showSlide(index) {

        current = index;

        track.style.transform = `translateX(-${current * 100}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === current);
        });

    }

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);

        });

    });

    setInterval(() => {

        current = (current + 1) % slides.length;

        showSlide(current);

    }, 5000);

}

createSlider(
    ".testimonials-track",
    ".testimonial-card",
    ".dot"
);

(function () {
    const hero = document.querySelector('.hero');
    const track = document.querySelector('.hero-track');
    const slides = document.querySelectorAll('.hero-container');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.querySelector('.hero-arrow--prev');
    const nextBtn = document.querySelector('.hero-arrow--next');

    const AUTOPLAY_MS = 5000;
    let current = 0;
    let autoplayTimer = null;
    let isPaused = false;

    function goTo(index) {
        current = (index + slides.length) % slides.length;

        // move the track
        track.style.transform = `translateX(-${current * 100}%)`;

        // toggle active state on slides — removing then re-adding 'is-active'
        // forces the CSS entrance animations to replay on the new active slide
        slides.forEach((slide, i) => {
            slide.classList.remove('is-active');
            if (i === current) {
                // force reflow so the browser registers the class removal
                // before it's added back, otherwise the animation won't restart
                void slide.offsetWidth;
                slide.classList.add('is-active');
            }
        });

        // sync dots + restart the fill animation on the active one
        dots.forEach((dot, i) => {
            const active = i === current;
            dot.classList.toggle('active', active);
            dot.setAttribute('aria-selected', active ? 'true' : 'false');
            dot.classList.remove('run');
        });
        if (dots[current]) {
            void dots[current].offsetWidth;
            dots[current].classList.add('run');
        }
    }

    function next() { goTo(current + 1); restartAutoplay(); }
    function prev() { goTo(current - 1); restartAutoplay(); }

    function startAutoplay() {
        stopAutoplay();
        autoplayTimer = setInterval(() => {
            if (!isPaused) goTo(current + 1);
        }, AUTOPLAY_MS);
    }
    function stopAutoplay() {
        if (autoplayTimer) clearInterval(autoplayTimer);
    }
    function restartAutoplay() {
        startAutoplay();
    }

    // --- controls ---
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => { goTo(i); restartAutoplay(); });
    });
    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevBtn) prevBtn.addEventListener('click', prev);

    // pause on hover / focus, resume on leave
    ['mouseenter', 'focusin'].forEach(evt =>
        hero.addEventListener(evt, () => { isPaused = true; })
    );
    ['mouseleave', 'focusout'].forEach(evt =>
        hero.addEventListener(evt, () => { isPaused = false; })
    );

    // keyboard navigation
    hero.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
    });

    // swipe support
    let touchStartX = 0;
    hero.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });
    hero.addEventListener('touchend', (e) => {
        const delta = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) > 40) {
            delta < 0 ? next() : prev();
        }
    }, { passive: true });

    // subtle 3D tilt on the active slide's image, mouse-driven — kept intentionally
    // faint (3deg max) so it reads as a refined detail rather than a gimmick
    function bindTilt(slide) {
        if (prefersReducedMotion) return;
        const img = slide.querySelector('.hero-image img');
        if (!img) return;
        const wrapper = slide.querySelector('.hero-image');

        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            img.style.transform = `rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
        });
        wrapper.addEventListener('mouseleave', () => {
            img.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    }
    slides.forEach(bindTilt);

    // init
    goTo(0);
    startAutoplay();
})();

document.addEventListener("DOMContentLoaded", () => {
    const text = "Experience premium dental treatments with state-of-the-art technology and compassionate care. Your smile is our passion.";
    const element = document.getElementById("typing-text");

    if (prefersReducedMotion) {
        element.textContent = text;
        return;
    }

    element.innerHTML = "";

    let index = 0;

    function typeText() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeText, 20); // typing speed
        } else {
            element.innerHTML += '<span class="cursor"></span>';
        }
    }

    typeText();
});

    // Team Modal — mirrors the name, role, experience, and summary already shown
    // on each team card; no credentials/institutions are added beyond that.
    function openTeamModal(memberId) {
            const teamData = {
        'priyanka': {
            name: 'Dr. Priyanka Nawale',
            role: 'Chief Dentist & Founder',
            experience: '7 Years Experience',
            focusAreas: ['Cosmetic Dentistry', 'Smile Makeovers'],
            bio: 'Dr. Priyanka Nawale is the Chief Dentist and Founder of Primus Dental, specializing in cosmetic dentistry and smile makeovers. With 7 years of experience, she brings a passion for creating beautiful, healthy smiles to every patient she treats.'
        },
        'james': {
            name: 'Dr. James Anderson',
            role: 'Orthodontist',
            experience: '12 Years Experience',
            focusAreas: ['Orthodontics', 'Dental Alignment'],
            bio: 'Dr. James Anderson is an orthodontist with 12 years of experience, focused on orthodontics and dental alignment. He is dedicated to helping patients achieve perfectly straight, healthy smiles.'
        },
        'emily': {
            name: 'Dr. Emily Chen',
            role: 'Endodontist',
            experience: '10 Years Experience',
            focusAreas: ['Root Canal Treatment', 'Endodontic Procedures'],
            bio: 'Dr. Emily Chen is an endodontist with 10 years of experience, specializing in root canal treatments and endodontic procedures using gentle, pain-free techniques.'
        }
            };

    const member = teamData[memberId];
    if (!member) return;
    const modalHTML = `
    <div class="modal active" id="team-modal" onclick="closeModal(event, 'team-modal')">
        <div class="modal-content" onclick="event.stopPropagation()">
            <button class="modal-close" onclick="closeModal(event, 'team-modal')">×</button>
            <div class="modal-header">
                <h2>${member.name}</h2>
                <p style="margin-top: 0.5rem; opacity: 0.9;">${member.role}</p>
                <p style="margin-top: 0.3rem; opacity: 0.9;">${member.experience}</p>
            </div>
            <div class="modal-body">
                <div class="modal-section">
                    <h3>Biography</h3>
                    <p>${member.bio}</p>
                </div>
                <div class="modal-section">
                    <h3>Focus Areas</h3>
                    <ul>
                        ${member.focusAreas.map(s => `<li>${s}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    </div>
    `;
    document.getElementById('modal-container').innerHTML = modalHTML;
        }

    // Service Modal
    function openServiceModal(serviceId) {
            const serviceData = {
        'implants': {
        name: 'Dental Implants',
    description: 'Dental implants are the gold standard for replacing missing teeth. They provide a permanent, natural-looking solution that functions just like your natural teeth.',
    benefits: ['Permanent solution', 'Natural appearance and function', 'Preserves jawbone', 'No damage to adjacent teeth', 'Improved confidence', 'Long-lasting results'],
    procedure: 'The implant procedure typically involves placing a titanium post into your jawbone, which acts as an artificial tooth root. After a healing period, a custom crown is attached to create a complete, functional tooth.',
    duration: '3-6 months (including healing time)',
    aftercare: ['Maintain good oral hygiene', 'Regular dental checkups', 'Avoid hard foods initially', 'Follow post-operative instructions']
                },
    'cosmetic': {
        name: 'Cosmetic Dentistry',
    description: 'Transform your smile with our comprehensive cosmetic dentistry services, including veneers, bonding, and smile makeovers.',
    benefits: ['Enhanced appearance', 'Boosted self-confidence', 'Corrects imperfections', 'Long-lasting results', 'Minimally invasive options', 'Natural-looking outcomes'],
    procedure: 'Cosmetic procedures vary based on your needs. From simple bonding to complete smile makeovers with veneers, we customize each treatment plan to achieve your ideal smile.',
    duration: '1-4 visits depending on treatment',
    aftercare: ['Regular brushing and flossing', 'Avoid staining foods', 'Use recommended toothpaste', 'Schedule regular cleanings']
                },
    'rootcanal': {
        name: 'Root Canal Treatment',
    description: 'Modern root canal therapy saves infected teeth with advanced, pain-free techniques using microscopic precision.',
    benefits: ['Saves natural tooth', 'Eliminates pain', 'Prevents spread of infection', 'Preserves jawbone', 'Cost-effective vs. extraction', 'Modern, comfortable procedure'],
    procedure: 'The infected pulp is carefully removed, the canal is cleaned and disinfected, then sealed with a biocompatible material. A crown is typically placed to protect the tooth.',
    duration: '1-2 appointments',
    aftercare: ['Take prescribed medications', 'Avoid chewing on treated side', 'Maintain oral hygiene', 'Return for crown placement']
                },
    'orthodontics': {
        name: 'Orthodontics',
    description: 'Straighten your teeth and perfect your bite with traditional braces or clear aligner systems for all ages.',
    benefits: ['Straighter teeth', 'Improved bite', 'Better oral health', 'Enhanced appearance', 'Increased confidence', 'Multiple treatment options'],
    procedure: 'After comprehensive evaluation, we create a customized treatment plan using braces or clear aligners to gradually move your teeth into proper alignment.',
    duration: '12-24 months average',
    aftercare: ['Wear retainers as directed', 'Maintain excellent oral hygiene', 'Attend regular adjustments', 'Follow dietary restrictions']
                },
    'whitening': {
        name: 'Teeth Whitening',
    description: 'Professional whitening treatments deliver dramatically brighter smiles in just one visit, with results lasting years.',
    benefits: ['Immediate results', 'Safe and effective', 'Professional-grade products', 'Dramatic whitening', 'Boosts confidence', 'Customizable intensity'],
    procedure: 'We apply professional-grade whitening gel to your teeth and activate it with special light technology, achieving several shades whiter in one appointment.',
    duration: '1-hour in-office treatment',
    aftercare: ['Avoid staining foods/drinks', 'Use whitening toothpaste', 'Consider touch-up treatments', 'Maintain good oral hygiene']
                },
    'preventive': {
        name: 'Preventive Care',
    description: 'Maintain optimal oral health with regular checkups, professional cleanings, and preventive treatments.',
    benefits: ['Early problem detection', 'Prevents serious issues', 'Saves money long-term', 'Maintains oral health', 'Professional cleaning', 'Personalized care plan'],
    procedure: 'Comprehensive exams, professional cleanings, digital X-rays, oral cancer screenings, and fluoride treatments to keep your smile healthy.',
    duration: '45-60 minutes per visit',
    aftercare: ['Brush twice daily', 'Floss daily', 'Schedule biannual visits', 'Follow recommended treatments']
                }
            };

    const service = serviceData[serviceId];
    const modalHTML = `
    <div class="modal active" id="service-modal" onclick="closeModal(event, 'service-modal')">
        <div class="modal-content" onclick="event.stopPropagation()">
            <button class="modal-close" onclick="closeModal(event, 'service-modal')">×</button>
            <div class="modal-header">
                <h2>${service.name}</h2>
                <p style="margin-top: 0.5rem; opacity: 0.9;">${service.description}</p>
            </div>
            <div class="modal-body">
                <div class="modal-section">
                    <h3>Benefits</h3>
                    <ul>
                        ${service.benefits.map(b => `<li>${b}</li>`).join('')}
                    </ul>
                </div>
                <div class="modal-section">
                    <h3>Procedure Overview</h3>
                    <p>${service.procedure}</p>
                </div>
                <div class="modal-section">
                    <h3>Treatment Duration</h3>
                    <p>${service.duration}</p>
                </div>
                <div class="modal-section">
                    <h3>Aftercare Tips</h3>
                    <ul>
                        ${service.aftercare.map(a => `<li>${a}</li>`).join('')}
                    </ul>
                </div>
                <div style="margin-top: 2rem; text-align: center;">
                    <a href="#contact" class="btn btn-primary" onclick="closeModal(event, 'service-modal')">Book Appointment</a>
                </div>
            </div>
        </div>
    </div>
    `;
    document.getElementById('modal-container').innerHTML = modalHTML;
        }

    // Gallery Modal
    function openGalleryModal(element) {
            const dataBefore=element.getAttribute('data-before');
    const dataAfter=element.getAttribute('data-after');
    console.log("before ",dataBefore," after ",dataAfter);
    const modalHTML = `
    <div class="modal active" id="gallery-modal" onclick="closeModal(event, 'gallery-modal')">
        <div class="modal-content" onclick="event.stopPropagation()" style="max-width: 900px;">
            <button class="modal-close" onclick="closeModal(event, 'gallery-modal')">×</button>
            <div class="modal-header">
                <h2>Smile Transformation</h2>
                <p style="margin-top: 0.5rem; opacity: 0.9;">Before & After Results</p>
            </div>
            <div class="modal-body">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
                    <div>
                        <h3 style="text-align: center; margin-bottom: 1rem;">Before</h3>
                        <div style="background-image:url('${dataBefore}'); aspect-ratio: 1; ; border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 4rem;" class="before-div"></div>
                    </div>
                    <div>
                        <h3 style="text-align: center; margin-bottom: 1rem;">After</h3>
                        <div style="background-image:url('${dataAfter}'); aspect-ratio: 1; ; border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 4rem;" class="after-div"></div>
                    </div>
                </div>
                <div class="modal-section">
                    <h3>About This Result</h3>
                    <p>Results shown reflect treatment provided at Primus Dental. Outcomes vary by patient — book a consultation to discuss what's possible for your smile.</p>
                </div>
                <div style="margin-top: 2rem; text-align: center;">
                    <a href="#contact" class="btn btn-primary" onclick="closeModal(event, 'gallery-modal')">Get Your Transformation</a>
                </div>
            </div>
        </div>
    </div>
    `;
    document.getElementById('modal-container').innerHTML = modalHTML;
        }

    // Close Modal
    function closeModal(event, modalId) {
        event.stopPropagation();
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
                setTimeout(() => {
        document.getElementById('modal-container').innerHTML = '';
                }, 300);
            }
        }

    // Form Submission
    function submitForm(event) {
        event.preventDefault();
    alert('Thank you for your message! We will contact you shortly to schedule your appointment.');
    event.target.reset();
        }

        // Smooth scroll offset for fixed navbar
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
        });
