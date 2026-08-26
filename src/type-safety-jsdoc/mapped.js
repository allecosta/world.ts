// @ts-check

/**
 * @template T
 * @typedef {{ 
 *   [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
 * }} Getters
 */

/** @type {Getters<{ name: string, age: number }>} */
const userGetters = {
    getName: () => 'Han Solo',
    getAge: () => 91
};

const name1 = userGetters.getName();
const age = userGetters.getAge();

console.log(`Name: ${name1} and Age: ${age}`);