// deletando propriedade e valor
const fruits = {
    0: "banana",
    1: "manga",
    2: "kiui"
};

console.log(fruits[2]);

delete fruits[2];
console.log(fruits);

// verificando se a propriedade existe em um objeto
let result = (2 in fruits);
console.log(result);


// recebendo um objeto como um valor de propriedade
const person = {
    lastname: "Kenobi",
    force: 96,
    nave: {
        nave1: "starfight"
    }
};

console.log(person.nave.nave1);

person.firstname = "Obiwan";
console.log(person);

person.force = 90;
console.log(person.force);
