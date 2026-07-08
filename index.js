console.log("Hello world");

let a = 10;
let b = 5;
console.log("Additation = ",a+b);
console.log("Subtraction = ",a-b);
console.log("Multiplaction = ",a*b);
console.log("divison = ",a/b);
const name = "amee";
console.log(name);

const people = ['amee','dhara','bhumi','rose','mariya'];
const age = [15,20,30,41,23,63];

console.log(people);

//ES6 Modules (ECMAScript Modules - ESM)
export function add(a,b){
    return a+b;
}

export const pi = 3.14;

export function greet(name){
    return `Hello ${name}!`;
}

export function Multiplaction(a,b){
    return a*b;
}

export function divison(a,b){
    return a/b;
}

//Combining Default and Named Exports
export class person {
    constructor (name){
        this.name = name
    }
    sayHello () {
        return `Hello,I am ${this.name}`;
    }
}

//CommonJS Modules
export function cadd(a,b){
    return a+b;
}

export function ccmul(a,b){
    return a*b;
}

export function capalization(str){
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverceString(str) {
    return str.split('').reverse().join('');
}



