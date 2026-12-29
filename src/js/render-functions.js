// GLightbox
import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galleryList = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const lightbox = GLightbox({
    selector: '.gallery a',
    loop: true,
});

export const createGallery = (images) => {
    const markup = images.map(({ webformatURL, largeImageURL, tags, likes, views, comments, downloads }) =>
        `<li class="gallery-item">
            <a href="${largeImageURL}" class="glightbox" data-description="${tags}">
                <img src="${webformatURL}" alt="${tags}" />
            </a>

            <ul class="description-list">
                <li class="description-item">
                    <h2 class="description-title">Likes</h2>
                    <p class="description-text">${likes}</p>
                </li>
                <li class="description-item">
                    <h2 class="description-title">Views</h2>
                    <p class="description-text">${views}</p>
                </li>
                <li class="description-item">
                    <h2 class="description-title">Comments</h2>
                    <p class="description-text">${comments}</p>
                </li>
                <li class="description-item">
                    <h2 class="description-title">Downloads</h2>
                    <p class="description-text">${downloads}</p>
                </li>
            </ul>
        </li>`
    ).join('');

    galleryList.innerHTML = markup;

    lightbox.reload();
};

export const clearGallery = () => {
    galleryList.innerHTML = '';
}

export const showLoader = () => {
    loader.classList.remove('is-hidden')
}

export const hideLoader = () => {
    loader.classList.add('is-hidden');
}