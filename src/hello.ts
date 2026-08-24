/**
 * 
 * tsc .\src\hello.ts --outDir build 
 * 
 * npx tsc .\src\hello.ts --outDir build
 *  
 * tsc .\src\array.ts --outDir build --noEmitOnError
 * 
 * tsc --help 
 */

function hello(name: string): string {
    return `Hello, ${name}!`;
}

let message: string = hello("TypeScript");
console.log(message);