"use strict";
function printStatusCode(code) {
    console.log(`Status Code: ${code}`);
}
printStatusCode(200);
printStatusCode('200');
function printStatusCodeMessage(messageCode) {
    if (typeof messageCode === 'string')
        console.log(`Status Code: ${messageCode.toUpperCase()}`);
    else
        console.log(`Status Code: ${messageCode}`);
}
printStatusCodeMessage(404);
printStatusCodeMessage("Status code 200!");
