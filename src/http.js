const axios = require('axios');

const url = 'https://http.cat/404';

axios.get(url)
    .then(res => {
        if (res.status === 404) {
            console.log("Status code 404 encontrado!")
        } else {
            console.log("OPS ...");
        }
    })