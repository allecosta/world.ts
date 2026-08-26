// @ts-check

/**
 * Calculates the area of a rectangle
 * @param {number} width 
 * @param {number} height 
 * @returns {number}
 */
function calculateArea(width, height) {
    return width * height;
}

let rectangle = calculateArea(5, 17);

console.log(`Rectangle: ${rectangle}`);