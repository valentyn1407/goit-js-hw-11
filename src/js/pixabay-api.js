// axios
import axios from "axios";

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '59460863-51e1a6c67ec839b08560b5964';

export const getImagesByQuery = (query) => {
    return axios
        .get(BASE_URL, {
        params: {
            key: API_KEY,
            q: query,
            image_type: 'photo',
            orientation: 'horizontal',
            safesearch: true,
        }
        })
        .then(res => res.data)
};