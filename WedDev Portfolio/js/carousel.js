
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('screenshotCarousel');
    if (!carousel) return; 

    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const nextButton = carousel.querySelector('.next-btn');
    const prevButton = carousel.querySelector('.prev-btn');
    
    // Total number of slides
    const slideCount = slides.length;
    let currentSlide = 0;
    const updateCarousel = () => {
        const offset = currentSlide * 100;
        track.style.transform = `translateX(-${offset}%)`;
    };

    const goToNextSlide = () => {
        currentSlide = (currentSlide + 1) % slideCount;
        updateCarousel();
    };
    const goToPrevSlide = () => {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateCarousel();
    };
    
    nextButton.addEventListener('click', goToNextSlide);
    prevButton.addEventListener('click', goToPrevSlide);
    
    updateCarousel();
});