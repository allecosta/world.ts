const cars = {
    car1: "bmw",
    car2: "ferrari",
    car3: "maclaren",

    fullcars() {
        return `1º ${this.car1}\n 2º ${this.car2}\n 3º ${this.car3}`
    }
};

console.log(cars.fullcars());
//console.log(cars);

cars.car4 = "fiat";
console.log(cars)

const person = {
    firstname: "maria",
    lastname: "rosa",
    fullname() {
        return (`${this.firstname} ${this.lastname}`).toUpperCase();
    }
};

console.log(person.fullname());
//console.log(person);