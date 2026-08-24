function Person(first, last, age, eye) {
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.colorEye = eye;
}

const myPerson = new Person("Anakin", "Skywalker", 50, "green");
console.log(myPerson);
console.log(`O lado Jedi de ${myPerson.firstName} ${myPerson.lastName}`);

myPerson.nationality = "English";
console.log(myPerson);

myPerson2 = new Person("Léia", "Skywalker", "30", "blue");
console.log(myPerson2);

Person.prototype.force = 100;
console.log(myPerson2);
console.log(myPerson);

function Animal(type, color) {
    this.type = type;
    this.color = color;
    this.action = function() {
        return this.type + " " + this.color;
    }
}

const dog = new Animal("shi tsu", "black");
const cat = new Animal("Sianes", "yellow");

