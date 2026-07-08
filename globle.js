//Global Object

// console.log(global);

//exicute after 3secs onces
// setTimeout(()=>{
//     console.log("set time function");
//     // clearInterval(inter);
// },3000);

//exicute after every 2 secs
// const inter = setInterval(()=>{
//     console.log("set Interval function");
// },1000);

console.log(__dirname);   //give the directory name
console.log(__filename);    //give the file name

// const xyz = require('./index');
// console.log(xyz);
// // console.log(people);  //is not defined
// console.log(xyz.people,xyz.age);

//if we only want access or need people from other file 
const {people} =require('./index');
console.log(people);
console.log(age);   //not defined bcz we takes people only.