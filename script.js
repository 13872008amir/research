document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.style.opacity = '0';
            setTimeout(function() {
                preloader.style.display = 'none';
                
                // Initialize animations after preloader
                initAnimations();
                initSlider();
                initSectionLinks();
            }, 500);
        }, 1500);
    });
    
    // Initialize animations
    function initAnimations() {
        // Header animation on scroll
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(28, 150, 77, 0.95)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
                header.style.padding = '0.5rem 2rem';
            } else {
                header.style.background = 'var(--primary-color)';
                header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                header.style.padding = '1rem 2rem';
            }
        });
         
        // Navigation active state
        const navLinks = document.querySelectorAll('.main-nav a');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Smooth scroll to section
                const sectionId = this.getAttribute('data-section');
                const section = document.getElementById(sectionId);
                if (section) {
                    window.scrollTo({
                        top: section.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Initialize Slider
    function initSlider() {
        const slider = document.querySelector('.slider');
        const slides = document.querySelectorAll('.slide');
        const dotsContainer = document.querySelector('.slider-dots');
        const prevBtn = document.querySelector('.slider-prev');
        const nextBtn = document.querySelector('.slider-next');
        
        let currentSlide = 0;
        let slideInterval;
        const intervalTime = 6000;
        
        // Create dots
        slides.forEach((slide, index) => {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
        
        const dots = document.querySelectorAll('.slider-dot');
        
        // Next slide function
        function nextSlide() {
            goToSlide((currentSlide + 1) % slides.length);
        }
        
        // Previous slide function
        function prevSlide() {
            goToSlide((currentSlide - 1 + slides.length) % slides.length);
        }
        
        // Go to specific slide
        function goToSlide(index) {
            // Reset all slides and dots
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            // Set new active slide and dot
            currentSlide = index;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
            
            // Reset interval
            resetInterval();
        }
        
        // Reset autoplay interval
        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, intervalTime);
        }
        
        // Event listeners
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        
        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowRight') {
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                prevSlide();
            }
        });
        
        // Touch events for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        slider.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, {passive: true});
        
        slider.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, {passive: true});
        
        function handleSwipe() {
            if (touchEndX < touchStartX - 50) {
                nextSlide();
            } else if (touchEndX > touchStartX + 50) {
                prevSlide();
            }
        }
        
        // Start autoplay
        resetInterval();
        
        // Pause on hover
        slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
        slider.addEventListener('mouseleave', resetInterval);
    }
    
    // Initialize Section Links
    function initSectionLinks() {
        const sectionLinks = document.querySelectorAll('.section-links a');
        const slides = document.querySelectorAll('.slide');
        
        sectionLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Update active state
                sectionLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Get target slide
                const targetSlide = this.getAttribute('data-slide');
                
                // Find and activate the corresponding slide
                slides.forEach((slide, index) => {
                    if (slide.getAttribute('data-slide') === targetSlide) {
                        // Reset all slides
                        slides.forEach(s => s.classList.remove('active'));
                        
                        // Activate target slide
                        slide.classList.add('active');
                        
                        // Update dots if needed
                        const dots = document.querySelectorAll('.slider-dot');
                        dots.forEach(dot => dot.classList.remove('active'));
                        dots[index].classList.add('active');
                        
                        // Reset interval
                        resetInterval();
                    }
                });
            });
        });
    }
    
    // GSAP Animations
    function initGSAPAnimations() {
        // Animate elements on scroll
        gsap.registerPlugin(ScrollTrigger);
        
        // Example animation for sections
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 50,
                duration: 1
            });
        });
    }
    
    // Call GSAP animations after everything is loaded
    setTimeout(initGSAPAnimations, 1000);
});
// این کد را در فایل JavaScript سایت خود قرار دهید

function navigateWithEffect(targetPage) {
    // صفحه فعلی
    const currentPage = document.querySelector('.page.active');
    
    // صفحه مقصد
    const nextPage = document.getElementById(targetPage);
    
    if (currentPage === nextPage) return;
    
    // افکت خروج
    currentPage.classList.add('page-exit');
    currentPage.classList.remove('active');
    
    // افکت ورود بعد از پایان افکت خروج
    setTimeout(() => {
        nextPage.classList.add('page-enter');
        nextPage.classList.add('active');
        
        // حذف کلاس‌های افکت بعد از پایان
        setTimeout(() => {
            currentPage.classList.remove('page-exit');
            nextPage.classList.remove('page-enter');
        }, 500);
    }, 500);
}

// CSS مورد نیاز
/*
.page {
    opacity: 0;
    transform: scale(0.95);
    transition: all 0.5s ease;
    display: none;
}
.page.active {
    opacity: 1;
    transform: scale(1);
    display: block;
}
.page-exit {
    opacity: 0;
    transform: scale(1.05);
}
.page-enter {
    opacity: 1;
    transform: scale(1);
}
*/