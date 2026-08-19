const axios = require('axios');

const baseUrl = 'https://httpbin.org/get?nome=';
const names = ['jose', 'marcos', 'sara', 'rosa', 'maria', '4nvil', 'jesus', 'barto'];

for (let i = 0; i < names.length; i++) {
    const url = baseUrl + names[i];
    
    axios.get(url)
        .then(response => {
            if (response.status === 200) {
                console.log(`Nome ${names[i]} retornou dados!`);
            }
        })
        .catch(error => {
            console.log('OPS! 403 ou 404');
        });
}
