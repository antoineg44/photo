const lightbox = document.getElementById('lightbox');
const imageGrande = document.getElementById('imageGrande');

const images = Array.from(
    document.querySelectorAll('[data-image="1"]')
);

let indexImage = 0;

document.querySelectorAll('.element.media img').forEach(miniature => {

    const marquerChargee = () =>
        miniature.closest('.element.media').classList.add('charge');

    if (miniature.complete) {
        marquerChargee();
    } else {
        miniature.addEventListener('load', marquerChargee);
        miniature.addEventListener('error', marquerChargee);
    }

});

function afficherImage(index) {

    if (!images.length) return;

    indexImage = (
        index + images.length
    ) % images.length;

    lightbox.classList.add('active', 'loading');

    document.body.classList.add('lightbox-ouverte');

    imageGrande.src = images[indexImage].href;

    // Image déjà en cache : l'événement load peut ne pas se déclencher
    if (imageGrande.complete && imageGrande.naturalWidth) {
        lightbox.classList.remove('loading');
    }
}

function finChargement() {
    lightbox.classList.remove('loading');
}

imageGrande.addEventListener('load', finChargement);
imageGrande.addEventListener('error', finChargement);

images.forEach((image, index) => {

    image.addEventListener('click', event => {

        event.preventDefault();

        afficherImage(index);

    });

});

function fermerLightbox() {

    lightbox.classList.remove('active', 'loading');

    document.body.classList.remove('lightbox-ouverte');

    imageGrande.src = '';
}

document.getElementById('fermer')
    .addEventListener('click', fermerLightbox);

document.getElementById('precedent')
    .addEventListener('click', () => {

        afficherImage(indexImage - 1);

    });

document.getElementById('suivant')
    .addEventListener('click', () => {

        afficherImage(indexImage + 1);

    });

const lightboxVideo = document.getElementById('lightboxVideo');
const videoGrande = document.getElementById('videoGrande');

document.querySelectorAll('[data-video]').forEach(lien => {

    lien.addEventListener('click', event => {

        event.preventDefault();

        videoGrande.src = lien.dataset.video;

        lightboxVideo.classList.add('active');

        document.body.classList.add('lightbox-ouverte');

        videoGrande.play().catch(() => {});

    });

});

function fermerVideo() {

    videoGrande.pause();

    videoGrande.removeAttribute('src');

    videoGrande.load();

    lightboxVideo.classList.remove('active');

    document.body.classList.remove('lightbox-ouverte');
}

document.getElementById('fermerVideo')
    .addEventListener('click', fermerVideo);

document.addEventListener('keydown', event => {

    if (lightboxVideo.classList.contains('active') && event.key === 'Escape') {
        fermerVideo();
        return;
    }

    if (!lightbox.classList.contains('active')) return;

    if (event.key === 'Escape') {
        fermerLightbox();
    }

    if (event.key === 'ArrowLeft') {
        afficherImage(indexImage - 1);
    }

    if (event.key === 'ArrowRight') {
        afficherImage(indexImage + 1);
    }

});
