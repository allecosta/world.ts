const person = {
    name: "Solo",
    age: 75,
    city: "NY"
};

let text = person;
console.log(text);

text = `${person.name}, ${person.age}, ${person.city}`;
console.log(text);

text = "";

for (let i in person) {
    text += person[i] + " ";
}

console.log(text);

const arr = Object.values(person);
console.log(arr);

let text2 = arr.toString();
console.log(text);

const fruits = {
    banana: 500,
    manga: 300,
    maracuja: 100,
    kiwi: "good"
};

let text3 = "";

for (let [fruit, value] of Object.entries(fruits)) {
    text3 += `${fruit}: ${value}\n`;
}

console.log(text3);

let text4 = JSON.stringify(fruits);
console.log(text4);