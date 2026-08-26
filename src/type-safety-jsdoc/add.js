// @ts-check

/**
 * JSDoc with TypeScript allows you to add type checking to JavaScript files without converting them to .ts
 * 
 * To enable TypeScript checking in JavaScript files, you need to: 
 * 
 * Enable checkJs or use // @ts-check in individual files
 * 
 * This function adds two numbers.
 * 
 * @param {number} a 
 * @param {number} b 
 * @returns {number}
 */ 
function add(a, b) {
    return a + b;
}

console.log(add(0, 5));