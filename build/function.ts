function getTime(): string {
    let day: number = new Date().getDay();
    let month: number = new Date().getMonth();
    let year: number = new Date().getFullYear();
    
    return `Hoje é ${day}/${month}/${year}`;
}

console.log(getTime());

function helloWorld(): void {
    console.log('hello');
}

helloWorld();

function mult(a: number, b: number): number {
    return a * b;
}

console.log(mult(10, 100));