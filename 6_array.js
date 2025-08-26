const myarr = [0, 1, 2, 3, 4, 5, 6]

const myheros = ["spiderman", "Ironman"]

const myarr2 = new Array(1, 2, 3, 4)
//console.log(myheros[1]);

//Array methods

myarr.push(7)
myarr.pop(7)
//console.log(myarr);

myarr.unshift(9)
myarr.shift(9)
//console.log(myarr);

// console.log(myarr.includes(3));
// console.log(myarr.indexOf(3));

const newarr = myarr.join() // all value convert in string
//console.log(newarr);

//slice, splice

//console.log("A", myarr);

const myn1 = myarr.slice(1, 3)
//console.log(myn1);
//console.log("B", myarr);

const myn2 = myarr.splice(1, 3)
//console.log(myn2);

// console.log("C", myarr);
// console.log(myarr);

//2nd video

const marvelheros = ["thor", "Ironman", "Spiderman"]
const DCheros = ["superman", "flash", "Batman"]

//marvelheros.push(DCheros)
// console.log(marvelheros[3][1]);

const allheros = marvelheros.concat(DCheros)
//console.log(allheros);

const allnewheros = [...DCheros, ...marvelheros]
//console.log(allnewheros);

const anotherarr = [1,2,3,[4,5,6,[7,8]]]

const realarr = anotherarr.flat(Infinity)
//console.log(realarr);



// console.log(Array.isArray("Hriody"));
// console.log(Array.from("Hriody"));
// console.log(Array.from({name : "Hriody"})); // interesting it will give emplty array bz it cant read from bracess

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));
