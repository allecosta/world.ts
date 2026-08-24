/**
 * Porpriedades
 */

const car = {
    name: "bmw",
    cor: "black",
    price: 250.0
};

console.log(car.price);

const person = {};

person.firstname = 'Léia';
person.force = 90;

console.log(person);



/**
 * Metodos
 */

const star = {
    firstname: "Luke",
    lastname: "Skywalker",
    force: 95,
    data: function() {
        return `Name: ${this.firstname} ${this.lastname} e sua força é: ${this.force}` 
    }
};

console.log(star.data());

