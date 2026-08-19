/**
 * 
 * tsc .\build\hello.ts --outDir src 
 * 
 * npx tsc .\build\hello.ts --outDir src
 *  
 * tsc .\build\array.ts --outDir src --noEmitOnError
 * 
 * tsc --help 
 */

function hello(name: string): string {
    return `Hello, ${name}!`;
}

let message: string = hello("TypeScript");
console.log(message);