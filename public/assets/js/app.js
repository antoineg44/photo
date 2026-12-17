const lightbox = document.getElementById('lightbox');
const imageGrande = document.getElementById('imageGrande');

const images = Array.from(
    document.querySelectorAll('[data-image="1"]')
);

let indexImage = 0;

/* Message d'aide tactile : masquable, mémorisé dans le navigateur */

const aideTactile = document.getElementById('aideTactile');

if (aideTactile) {

    try {
        if (localStorage.getItem('aideTactileMasquee') === '1') {
            aideTactile.classList.add('masquee');
        }
    } catch (e) {}

    document.getElementById('fermerAideTactile')
        .addEventListener('click', () => {

            aideTactile.classList.add('masquee');

            try {
                localStorage.setItem('aideTactileMasquee', '1');
            } catch (e) {}

        });
}

/* Appui long sur écran tactile : affiche nom, date et bouton de téléchargement */

const DUREE_APPUI_LONG = 500;

document.querySelectorAll('.element.media').forEach(element => {

    let minuteur = null;
    let appuiLong = false;
    let departX = 0;
    let departY = 0;

    const annuler = () => {
        clearTimeout(minuteur);
        minuteur = null;
    };

    element.addEventListener('touchstart', event => {

        appuiLong = false;
        departX = event.touches[0].clientX;
        departY = event.touches[0].clientY;

        annuler();

        minuteur = setTimeout(() => {
            appuiLong = true;
            element.classList.add('infos-visibles');
        }, DUREE_APPUI_LONG);

    }, { passive: true });

    element.addEventListener('touchmove', event => {

        const dx = event.touches[0].clientX - departX;
        const dy = event.touches[0].clientY - departY;

        if (Math.hypot(dx, dy) > 10) {
            annuler();
        }

    }, { passive: true });

    element.addEventListener('touchend', annuler);
    element.addEventListener('touchcancel', annuler);

    element.addEventListener('contextmenu', event => {
        if (event.target.closest('.media-link')) {
            event.preventDefault();
        }
    });

    // Empêche l'ouverture de la photo/vidéo à la fin d'un appui long
    element.addEventListener('click', event => {

        if (appuiLong && event.target.closest('.media-link')) {
            event.preventDefault();
            event.stopPropagation();
        }

        appuiLong = false;

    }, true);

});

document.addEventListener('touchstart', event => {

    document.querySelectorAll('.element.media.infos-visibles').forEach(element => {
        if (!element.contains(event.target)) {
            element.classList.remove('infos-visibles');
        }
    });

}, { passive: true });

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
