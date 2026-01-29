// ===== Navbar Scroll Effect =====
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===== Hero Carousel =====
const carouselItems = document.querySelectorAll('.carousel-item');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicatorsContainer = document.getElementById('indicators');

let currentSlide = 0;
let autoSlideInterval;

// Create indicators
carouselItems.forEach((_, index) => {
    const indicator = document.createElement('div');
    indicator.classList.add('indicator');
    if (index === 0) indicator.classList.add('active');
    indicator.addEventListener('click', () => goToSlide(index));
    indicatorsContainer.appendChild(indicator);
});

const indicators = document.querySelectorAll('.indicator');

function showSlide(index) {
    carouselItems.forEach(item => item.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));

    carouselItems[index].classList.add('active');
    indicators[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    let next = currentSlide + 1;
    if (next >= carouselItems.length) next = 0;
    showSlide(next);
}

function prevSlide() {
    let prev = currentSlide - 1;
    if (prev < 0) prev = carouselItems.length - 1;
    showSlide(prev);
}

function goToSlide(index) {
    showSlide(index);
    resetAutoSlide();
}

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

// Start auto-slide
startAutoSlide();

// Pause auto-slide on hover
const carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
carousel.addEventListener('mouseleave', startAutoSlide);

// ===== Category Carousels =====
const categoryCards = document.querySelectorAll('.category-card');
const categoryCarousels = [];

// Initialize each category carousel
categoryCards.forEach((card, cardIndex) => {
    const carouselItems = card.querySelectorAll('.category-carousel-item');

    if (carouselItems.length > 1) {
        let currentIndex = 0;
        let intervalId;

        function showCategorySlide(index) {
            carouselItems.forEach(item => item.classList.remove('active'));
            carouselItems[index].classList.add('active');
            currentIndex = index;
        }

        function nextCategorySlide() {
            let next = (currentIndex + 1) % carouselItems.length;
            showCategorySlide(next);
        }

        function startCategoryCarousel() {
            intervalId = setInterval(nextCategorySlide, 3000); // Change every 3 seconds
        }

        function stopCategoryCarousel() {
            clearInterval(intervalId);
        }

        // Start auto-slide for this category
        startCategoryCarousel();

        // Pause on hover
        card.addEventListener('mouseenter', stopCategoryCarousel);
        card.addEventListener('mouseleave', startCategoryCarousel);

        // Store carousel data
        categoryCarousels.push({
            card,
            items: carouselItems,
            currentIndex,
            intervalId,
            start: startCategoryCarousel,
            stop: stopCategoryCarousel
        });
    }
});

// ===== Portfolio Category Cards Click Handler =====
const filterBtns = document.querySelectorAll('.filter-btn');

categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');

        // Scroll to gallery section
        document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });

        // Filter gallery after scroll
        setTimeout(() => {
            filterBtns.forEach(btn => btn.classList.remove('active'));
            const targetBtn = document.querySelector(`[data-filter="${category}"]`);
            if (targetBtn) {
                targetBtn.classList.add('active');
                filterGallery(category);
            }
        }, 500);
    });
});

// ===== Gallery Filter =====
const galleryItems = document.querySelectorAll('.gallery-item');

function filterGallery(filter) {
    galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
            item.classList.remove('hide');
            setTimeout(() => {
                item.style.animation = 'fadeInUp 0.5s ease';
            }, 100);
        } else {
            item.classList.add('hide');
        }
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        filterGallery(filter);
    });
});

// ===== Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentLightboxIndex = 0;
let visibleGalleryItems = [];

function updateVisibleItems() {
    visibleGalleryItems = Array.from(galleryItems).filter(item => !item.classList.contains('hide'));
}

function openLightbox(index) {
    updateVisibleItems();
    currentLightboxIndex = index;
    const imgSrc = visibleGalleryItems[index].querySelector('img').src;
    lightboxImg.src = imgSrc;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showNextLightboxImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % visibleGalleryItems.length;
    const imgSrc = visibleGalleryItems[currentLightboxIndex].querySelector('img').src;
    lightboxImg.src = imgSrc;
}

function showPrevLightboxImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
    const imgSrc = visibleGalleryItems[currentLightboxIndex].querySelector('img').src;
    lightboxImg.src = imgSrc;
}

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        updateVisibleItems();
        const itemIndex = visibleGalleryItems.indexOf(item);
        if (itemIndex !== -1) {
            openLightbox(itemIndex);
        }
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', showNextLightboxImage);
lightboxPrev.addEventListener('click', showPrevLightboxImage);

// Close lightbox on background click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNextLightboxImage();
        if (e.key === 'ArrowLeft') showPrevLightboxImage();
    }
});

// ===== Contact Form =====
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // In a real application, you would send this data to a server
    // For now, we'll just show an alert
    alert(`Thank you, ${name}! Your message has been received. I'll get back to you soon at ${email}.`);

    // Reset form
    contactForm.reset();
});

// ===== Smooth Scroll for All Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.category-card, .gallery-item, .contact-card, .stat').forEach(el => {
    observer.observe(el);
});
