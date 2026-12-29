// iziToast
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

import { getImagesByQuery } from "./js/pixabay-api";
import { createGallery, clearGallery, hideLoader, showLoader } from "./js/render-functions";

const errorMessage = () => {
    iziToast.show({
        message: 'Sorry, there are no images matching your search query. Please try again!',
        messageSize: '16px',
        messageColor: '#fafafb',
        position: 'topRight',
        backgroundColor: '#ef4040',
        maxWidth: '432px',
    });
}

const searchForm = document.querySelector('.form');


searchForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const query = formData.get('search-text').trim();
    
    clearGallery();

    if (query === '') {
        errorMessage();
        return
    }

    showLoader();

    getImagesByQuery(query).then((data) => {
        if (data.hits.length === 0) {
            errorMessage();
            return
        }

        createGallery(data.hits);
    }).catch(() => {
        errorMessage();
    }).finally(() => {
        hideLoader();
    });
})