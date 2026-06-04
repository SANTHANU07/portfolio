/* --------------------------------------------------
   Santhanu's Portfolio JavaScript Logic
-------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // ---- Mobile Navigation Toggle ----
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navbar) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !isExpanded);
            navbar.classList.toggle('active');
            
            // Toggle hamburger icon appearance
            const icon = mobileToggle.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars-staggered';
            }
        });

        // Close mobile menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
                const icon = mobileToggle.querySelector('i');
                icon.className = 'fa-solid fa-bars-staggered';
            });
        });
    }

    // ---- Smooth Scrolling for Hash Links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- Intersection Observer for Reveal Animations ----
    const revealElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Once it animated, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.12, // Trigger when 12% of the element is visible
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ---- Skill Bars Animation ----
    const skillCategoryCards = document.querySelectorAll('.skill-category-card');
    
    const animateSkills = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach(bar => {
                    // Force a browser reflow to trigger CSS transition
                    bar.style.width = bar.style.width; 
                    // Let the transition happen
                });
                observer.unobserve(entry.target);
            }
        });
    };

    const skillsObserver = new IntersectionObserver(animateSkills, {
        threshold: 0.15
    });

    skillCategoryCards.forEach(card => {
        skillsObserver.observe(card);
    });

    // ---- Stats Counter Animation ----
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let counted = false;

    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                
                statNumbers.forEach(stat => {
                    const target = parseFloat(stat.getAttribute('data-target'));
                    const isDecimal = stat.getAttribute('data-decimal') !== null;
                    const decimalPlaces = isDecimal ? parseInt(stat.getAttribute('data-decimal')) : 0;
                    
                    let current = 0;
                    const duration = 1500; // Total count duration in milliseconds
                    const frameRate = 1000 / 60; // 60 FPS
                    const totalFrames = Math.round(duration / frameRate);
                    let frame = 0;

                    const counterInterval = setInterval(() => {
                        frame++;
                        const progress = frame / totalFrames;
                        // EaseOutQuad formula for smoother animation
                        const easeProgress = progress * (2 - progress);
                        current = easeProgress * target;

                        if (frame >= totalFrames) {
                            clearInterval(counterInterval);
                            current = target;
                        }

                        if (isDecimal) {
                            stat.textContent = current.toFixed(decimalPlaces);
                        } else {
                            stat.textContent = Math.floor(current) + (target >= 50 && target !== 170 ? '+' : '');
                        }
                    }, frameRate);
                });
                
                observer.unobserve(entry.target);
            }
        });
    };

    const statsObserver = new IntersectionObserver(animateCounters, {
        threshold: 0.3
    });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ---- Active Link on Scroll ----
    const sections = document.querySelectorAll('section[id]');
    const headerHeight = document.querySelector('.main-header').offsetHeight;

    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - headerHeight - 20;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.navbar a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    });

    // ---- Contact Form Handler ----
    const contactForm = document.getElementById('portfolio-contact-form');
    const formSuccessAlert = document.getElementById('form-success');

    if (contactForm && formSuccessAlert) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values (to simulate processing)
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const subject = document.getElementById('form-subject').value;
            const message = document.getElementById('form-message').value;

            // Submit Button loading state
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>';

            // Simulate form submission to backend (API call)
            setTimeout(() => {
                // Restore button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                // Show success alert
                formSuccessAlert.style.display = 'flex';
                contactForm.reset();

                // Smooth scroll to top of contact container to see the alert
                const contactGrid = document.querySelector('.contact-grid');
                contactGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                // Hide alert after 8 seconds
                setTimeout(() => {
                    formSuccessAlert.style.display = 'none';
                }, 8000);

            }, 1200);
        });
    }
});
