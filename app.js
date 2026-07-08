// //import any file here
import {add , pi} from './index.js';
console.log(add(2,3));
console.log(pi);

import { greet } from './index.js';
console.log(greet('node.js'));
console.log(greet('express.js'));

//name import with aliyas
import { Multiplaction as mul , divison as div } from './index.js';
console.log(mul(5,2)); //10
console.log(div(15,3)); //5

async function lodeMudule(){
    const math = await import('./index.js'); //dynamic import the module
    console.log("Dynamic imports output");
    console.log("Addition : " ,math.add(4,2));
    console.log("Multiplaction : ",math.Multiplaction(2,5));
}
lodeMudule();  //function call

import {person} from './index.js';
const user = new person('amee');
console.log(user.sayHello());
console.log(greet('ravi'));

//CommanJs modul import
import {cadd , ccmul , capalization , reverceString} from './index.js';

console.log("addition : ",cadd(5,2));
console.log("multiplaction : ",ccmul(7,2));
console.log("capitalization : ",capalization("hello"));
console.log("Reverce String : ",reverceString("amee"));

