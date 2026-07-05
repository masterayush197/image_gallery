let currentIndex = 0;
const images = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(src) {
    lightbox.style.display = 'flex';
    lightboxImg.src = src;
    currentIndex = Array.from(images).findIndex(img => img.src === src);
}

function closeLightbox() {
    lightbox.style.display = 'none';
}

function changeImage(dir, event) {
    event.stopPropagation(); // Prevent closing lightbox when clicking nav
    currentIndex = (currentIndex + dir + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
}