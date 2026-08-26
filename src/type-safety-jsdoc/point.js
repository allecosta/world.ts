// @ts-check

/** @typedef {{x: number, y: number}} Point */

/**
 * @typedef {Point & {z: number }} Point3D
 */

/** @typedef {Point3D} */
const point3d = {x: 25, y: 12, z: 83};
console.log(point3d);

const point2d = {x: 25, y: 12};
console.log(point2d);