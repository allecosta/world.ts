"use strict";
function getTime() {
    let day = new Date().getDay();
    let month = new Date().getMonth();
    let year = new Date().getFullYear();
    return `Hoje é ${day}/${month}/${year}`;
}
console.log(getTime());
function helloWorld() {
    console.log('hello');
}
helloWorld();
function mult(a, b) {
    return a * b;
}
console.log(mult(10, 100));
