"use strict"; // treat all js code as newer version

// alert( 3 + 3); // we are using node js not browser

/* console.log(3 +
     3); // Readability should be high
*/

// console.log("Hridoy");

let name = "Hridoy"
let age = 19
let isLoggedIn = false 

// number => 2 to 53
// bigint => use for big numbers like in stock, market big website, facebook
// string = ""
// boolean = True or false
// null = standalone value. null means emplty
// undefined => variable have declared but it not asssigned 
// symbol => unique. figma tools use symbol,
// object => 

//console.log(typeof null); // output - object it also called error of language
//console.log(typeof undefined); // output - undefined


// Data type conversion

let score = undefined

//console.log(typeof score);

let valueInNumber = Number(score);
//console.log(typeof valueInNumber );
//console.log(valueInNumber);

// "33" => 33 type number
// "33abc" => NaN type number
// "True" => 1; false => 0;

let IsLoggedIn = 1

let booleanisLoggedIn = Boolean (IsLoggedIn);
// console.log(booleanisLoggedIn);

// 1 => true; 0 => false
// "" => false
// "hitesh" => true

let someNumber = 33
let Stringnumber = String(someNumber)
//console.log(Stringnumber);
//console.log( typeof Stringnumber);

// **************Operation****************

let value = 3
let negValue = -value
//console.log(negValue) // output: -3

//console.log(2+2);
//console.log(2-2);
//console.log(2*2);
//console.log(2**2);
//console.log(2/2);
//console.log(2%2);

let str1 = "Hridoy"
let str2 = " Hossain"

let str3 = str1 + str2;
//console.log(str3); output : Hridoy Hossain

//console.log("1" + 2); //output:12
//console.log(1 + "2"); //output:12
//console.log("1" + 2 + 2); //output:122
//console.log(1 + 2 + "2"); //output:

//console.log(+true); //output:1
//console.log(true+); //output:error
//console.log(+""); //output:0

let gamecounter = 100;
gamecounter++;
++gamecounter;
//console.log(gamecounter); // output: 101

//*************comparison *******

//console.log(2 > 1);
//console.log(2 >= 1);
//console.log(2 < 1);
//console.log(2 == 1);
//console.log(2 != 1);

//console.log("2" > 1); //output : true
//console.log("02" > 1); //output : true


//console.log(null > 0); //output : false
//console.log(null == 0); //output : false
//console.log(null >= 0); //output : true

//console.log(undefined == 0); //output : false

// === 

//console.log("2"=== 2); //output: 

//********Summary***********

// premitive

// 7 categores: String, Number, Boolean, null, undefined, Symbol, BigInt

//const sscore = 100
//const scorevalue = 100.3

//const isloggedin = false
//const outsidetemp = null //output : objects 
//let userEmail;
//const id =  Symbol('123')
//const anotherid = symbol ('123') // they are not same

//const bignumber = 325553252521n // if we add n in the end the number then it would be aoutometically bigint



// Reference type (Non-premitive)
// Array, Objects, Functions, 

//const heros = ["ironman", "thor", "spiderman"];
 //let myobj = {
    // name: "Hridoy",  // object are in the carlibrackets
   //  age: 22,
//}

//const myfunc = function(){
 //    console.log("Hello world!");
//}

console.log("Hriody");

//********************Memory*****************
// Stack (Primitive)copy, Heap(non-Primitive) reference







