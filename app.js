// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('#nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Promotions Carousel
const promoSlide = document.getElementById('promo-slide');
const promoDots = document.getElementById('promo-dots');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let promoCurrentIndex = 0;
const promoItems = document.querySelectorAll('.carousel-item');
const totalPromos = promoItems.length;

// Create dots for each promo item
for (let i = 0; i < totalPromos; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        goToPromoSlide(i);
    });
    promoDots.appendChild(dot);
}

const dots = document.querySelectorAll('.carousel-dots .dot');

function goToPromoSlide(index) {
    promoSlide.style.transform = `translateX(-${index * 100}%)`;
    promoCurrentIndex = index;
    
    // Update active dot
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

prevBtn.addEventListener('click', () => {
    promoCurrentIndex = (promoCurrentIndex - 1 + totalPromos) % totalPromos;
    goToPromoSlide(promoCurrentIndex);
});

nextBtn.addEventListener('click', () => {
    promoCurrentIndex = (promoCurrentIndex + 1) % totalPromos;
    goToPromoSlide(promoCurrentIndex);
});

// Auto slide promotions
let promoAutoSlide = setInterval(() => {
    promoCurrentIndex = (promoCurrentIndex + 1) % totalPromos;
    goToPromoSlide(promoCurrentIndex);
}, 5000);

// Pause auto slide on hover
const carouselContainer = document.querySelector('.carousel-container');
carouselContainer.addEventListener('mouseenter', () => {
    clearInterval(promoAutoSlide);
});

carouselContainer.addEventListener('mouseleave', () => {
    promoAutoSlide = setInterval(() => {
        promoCurrentIndex = (promoCurrentIndex + 1) % totalPromos;
        goToPromoSlide(promoCurrentIndex);
    }, 5000);
});

// Testimonials Slider
const testimonialSlide = document.getElementById('testimonial-slide');
const testimonialPrev = document.getElementById('testimonial-prev');
const testimonialNext = document.getElementById('testimonial-next');

let testimonialCurrentIndex = 0;
const testimonialItems = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonialItems.length;

function goToTestimonialSlide(index) {
    testimonialSlide.style.transform = `translateX(-${index * 100}%)`;
    testimonialCurrentIndex = index;
}

testimonialPrev.addEventListener('click', () => {
    testimonialCurrentIndex = (testimonialCurrentIndex - 1 + totalTestimonials) % totalTestimonials;
    goToTestimonialSlide(testimonialCurrentIndex);
});

testimonialNext.addEventListener('click', () => {
    testimonialCurrentIndex = (testimonialCurrentIndex + 1) % totalTestimonials;
    goToTestimonialSlide(testimonialCurrentIndex);
});

// Form Validation
const appointmentForm = document.getElementById('appointment-form');

appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Simple validation
    let isValid = true;
    
    if (name === '') {
        alert('Please enter your name');
        isValid = false;
    } else if (email === '' || !isValidEmail(email)) {
        alert('Please enter a valid email address');
        isValid = false;
    } else if (phone === '') {
        alert('Please enter your phone number');
        isValid = false;
    } else if (message === '') {
        alert('Please enter a message or select a service');
        isValid = false;
    }
    
    if (isValid) {
        // In a real application, you would send this data to a server
        alert('Thank you for your appointment request! We will contact you soon to confirm your booking.');
        appointmentForm.reset();
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if(this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});