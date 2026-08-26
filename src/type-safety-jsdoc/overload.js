// @ts-check

/**
* @overload
* @param {string} a
* @param {string} b
* @returns {string}
*/

/**
* @overload
* @param {number} a
* @param {number} b
* @returns {number}
*/

/**
* @param {string | number} a
* @param {string | number} b
* @returns {string | number}
*/
function add(a, b) {
    if (typeof a === "string" || typeof b === "string") {
        return String(a) + String(b);
    }

    return a + b;
}

const strResult = add("Hello", " TypeScript");
console.log(strResult);

const numResult = add(12, 10);
console.log(numResult);