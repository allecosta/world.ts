// @ts-check

/**
 * @callback StringProcessor
 * @param {string} str 
 * @returns {string}
 */

/**
 * @type {StringProcessor}
 */
const toUpperCase = (str) => str.toUpperCase();

/**
 * 
 * @param {string[]} strings 
 * @param {StringProcessor} processor 
 * @returns {string[]}
 */
function stringProcessor(strings, processor) {
    return strings.map(processor);
}

const result = stringProcessor(["hello", "typeScript", "js"], toUpperCase);
console.log(result); 