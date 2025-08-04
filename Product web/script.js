document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.getElementById('creativeWebTestimonials');
    const items = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.carousel-control-prev');
    const nextBtn = document.querySelector('.carousel-control-next');
    const indicators = document.querySelectorAll('.carousel-indicators button');
    let currentIndex = 0;

    // Initialize carousel
    function initCarousel() {
        items.forEach((item, index) => {
            item.style.transform = `translateX(${100 * (index - currentIndex)}%)`;
        });
    }

    // Update carousel position
    function updateCarousel() {
        items.forEach((item, index) => {
            item.style.transition = 'transform 0.6s ease-in-out';
            item.style.transform = `translateX(${100 * (index - currentIndex)}%)`;
        });

        // Update active indicator
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    // Next slide
    function nextSlide() {
        currentIndex = (currentIndex + 1) % items.length;
        updateCarousel();
    }

    // Previous slide
    function prevSlide() {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarousel();
    }

    // Go to specific slide
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
    });

    // Auto-rotate (optional)
    let interval = setInterval(nextSlide, 6000);
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => clearInterval(interval));
    carousel.addEventListener('mouseleave', () => {
        interval = setInterval(nextSlide, 6000);
    });

    // Initialize
    initCarousel();
});
document.addEventListener('DOMContentLoaded', function() {
 
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    

    function updateActiveNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 300) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
   
    document.addEventListener('scroll', updateActiveNav);
    
  
    updateActiveNav();
    
   
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
           
            this.classList.add('active');
            
        
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});