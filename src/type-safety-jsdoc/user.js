// @ts-check

/**
* @typedef {Object} User
* @property {number} id - The user ID
* @property {string} username - The username
* @property {string} [email] - Optional email address
* @property {('admin'|'user'|'guest')} role - User role
* @property {() => string} getFullName - Method that returns full name
*/

/** @type {User} */
const currentUser = {
    id: 1,
    username: "dathvader",
    role: "admin",
    getFullName() {
        return "Anakin Skywalker";
    }
}

console.log(currentUser.getFullName());