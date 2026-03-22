document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. Scroll Reveal Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's the stats section, trigger the counter animation
                if (entry.target.classList.contains('stats')) {
                    animateCounters();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const slideUpElements = document.querySelectorAll('.slide-up');
    slideUpElements.forEach(el => {
        observer.observe(el);
    });

    // 4. Number Counter Animation for Stats
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        const counters = document.querySelectorAll('.stat-number');
        const speed = 200; // lower is faster

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                
                // Calculate increment
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCount();
        });
    }
    
    // 5. Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Testimonials Carousel
    const carousel = document.getElementById('testimonialCarousel');
    if (carousel) {
        const cards = carousel.querySelectorAll('.testimonial-card');
        const dots = carousel.querySelectorAll('.dot');
        const prevBtn = carousel.querySelector('.carousel-arrow.prev');
        const nextBtn = carousel.querySelector('.carousel-arrow.next');
        let currentIndex = 0;
        let autoPlayTimer;

        function showTestimonial(index) {
            cards.forEach((card, i) => {
                card.classList.remove('active');
                if (dots[i]) dots[i].classList.remove('active');
            });
            
            currentIndex = index;
            if (currentIndex >= cards.length) currentIndex = 0;
            if (currentIndex < 0) currentIndex = cards.length - 1;
            
            cards[currentIndex].classList.add('active');
            if (dots[currentIndex]) dots[currentIndex].classList.add('active');
        }

        function nextTestimonial() {
            showTestimonial(currentIndex + 1);
        }

        function prevTestimonial() {
            showTestimonial(currentIndex - 1);
        }

        function startAutoPlay() {
            autoPlayTimer = setInterval(nextTestimonial, 5000);
        }

        function resetAutoPlay() {
            clearInterval(autoPlayTimer);
            startAutoPlay();
        }

        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showTestimonial(index);
                resetAutoPlay();
            });
        });

        // Arrow navigation
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevTestimonial();
                resetAutoPlay();
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextTestimonial();
                resetAutoPlay();
            });
        }

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextTestimonial();
                } else {
                    prevTestimonial();
                }
                resetAutoPlay();
            }
        }, { passive: true });

        // Start auto-rotation
        startAutoPlay();
    }

    // 7. Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const formSuccess = document.getElementById('formSuccess');

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Clear previous errors
            this.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });

            // Validate Name
            const name = this.querySelector('#formName');
            if (!name.value.trim()) {
                name.closest('.form-group').classList.add('error');
                isValid = false;
            }

            // Validate Email
            const email = this.querySelector('#formEmail');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                email.closest('.form-group').classList.add('error');
                isValid = false;
            }

            // Validate Phone
            const phone = this.querySelector('#formPhone');
            const phoneRegex = /^[0-9+\-\s]{7,15}$/;
            if (!phone.value.trim() || !phoneRegex.test(phone.value)) {
                phone.closest('.form-group').classList.add('error');
                isValid = false;
            }

            // Validate Message
            const message = this.querySelector('#formMessage');
            if (!message.value.trim()) {
                message.closest('.form-group').classList.add('error');
                isValid = false;
            }

            if (isValid) {
                // Build mailto link
                const subject = encodeURIComponent(`Inquiry from ${name.value.trim()}`);
                const body = encodeURIComponent(
                    `Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\nPhone: ${phone.value.trim()}\n\nMessage:\n${message.value.trim()}`
                );
                
                window.location.href = `mailto:jsgroupofcompanies.pvtlimited@gmail.com?subject=${subject}&body=${body}`;
                
                // Show success message
                if (formSuccess) {
                    formSuccess.classList.add('show');
                }
                
                // Reset form
                contactForm.reset();
                
                // Hide success after 5 seconds
                setTimeout(() => {
                    if (formSuccess) formSuccess.classList.remove('show');
                }, 5000);
            }
        });

        // Remove error state on input
        contactForm.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', function () {
                this.closest('.form-group').classList.remove('error');
            });
        });
    }

    // 8. WhatsApp Button - Show after scrolling
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (whatsappBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                whatsappBtn.classList.add('visible');
            } else {
                whatsappBtn.classList.remove('visible');
            }
        });
    }
});
