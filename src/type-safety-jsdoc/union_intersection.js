// @ts-check

/** @typedef {{ name: string, age: number }} Person */
/** @typedef {Person & { employeeID: string }} Employee */
/** @typedef {Person | { guestID: string, visitDate: Date }} Visitor */

/** @type {Employee} */
const employee = {
    name: "Rosa",
    age: 99,
    employeeID: "e123"
}

/** @type {Visitor} */
const guest = {
    guestID: "g123",
    visitDate: new Date()
}

/**
 * 
 * @param {Visitor} v 
 * @returns {string}
 */
function getVisitorID(v) {
    if ('guestID' in v) {
        return v.guestID;
    }

    return v.name;
}

console.log(getVisitorID(guest));
//console.log(guesID);
console.log(guest.visitDate);
console.log(getVisitorID(employee));