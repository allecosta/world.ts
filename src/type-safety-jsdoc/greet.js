// @ts-check

/** 
 * @param {{firstname: string, lastname: string, age?: number}} person 
 * @returns string
 */
function greet(person) {
    return `Hello, ${person.firstname} ${person.lastname}`;
}

console.log(greet({firstname: "Léia", lastname: "Skywalker"}));
console.log(greet({firstname: "Luke", lastname: "Skywalker", age: 89}));