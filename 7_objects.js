//simgleton- constructor will make singleton

// object literals
Object.create // singleton

const mysym = Symbol("key1")
const jsuser = {
    name: "hriody",
    "full name" : "Sabbir hossain hridoy",
    age : 23,
    email : "hridoy@gmail.com",
    location : "Uttara",
    isLoggedIn : false,
    lastlogin : ["Monday", "Friday"],
    [mysym] : "key1"
}

// console.log(jsuser.email); // most of the case we will use to dot to access the object
// console.log(jsuser["email"]);
// console.log(jsuser["full name"]);
// console.log(jsuser[mysym]);
// console.log(jsuser["age"]);
// console.log(jsuser["location"]);
// console.log(jsuser["isLoggedIn"]);
// console.log(jsuser["lastlogin"]);

jsuser.email = "sabbir@gmail.com" // change email
//Object.freeze(jsuser) // after freeze the eamil we cant cange the email
jsuser.email = "hossain@gmail.com"
//console.log(jsuser);


jsuser.greetings = function(){
    console.log("Hello");
}
jsuser.greetingstwo = function(){
    console.log(`Hello, ${this.name}`);
}

// console.log(jsuser.greetings());
// console.log(jsuser.greetingstwo());

//part two
// object can be define two way singletone and non-singleton
//const tinderuser = new Object()   // singleton // empty objec
const tinderuser = {} //Non-singleton object output: empty object
tinderuser.id = "123abc"
tinderuser.name = "Sam"
tinderuser.isloggedin = false 
//console.log(tinderuser);

 const regularuser = {
    email: "sabbir@gmail.com",
    fullname: {
        userfullname:{
            firstname:"sabbir",
            middlename: "Hossain",
            lastname : "Hriody"
        }
    }
 }
//console.log(regularuser.fullname?.userfullname); ? for if not have the value in fullname

// concat objects

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}

//const obj3 = {obj1, obj2}
//const obj3 = Object.assign({}, obj1, obj2)
const obj3 = {...obj1, ...obj2}

console.log(obj3);

// when come value form database

const user = [
    {
        id : 1,
        email: "h@gmail.com"
    },
    {
        id : 1,
        email: "h@gmail.com"
    },
    {
        id : 1,
        email: "h@gmail.com"
    },
]

 user[1].email
 console.log(tinderuser);
 console.log(Object.keys(tinderuser));
 console.log(Object.values(tinderuser));
 console.log(Object.entries(tinderuser));


console.log(tinderuser.hasOwnProperty('isloggedin'));

//Importat methood we can learn
//  go to console and Write 

//  const obj1 = {1: "a", 1: "b"}
















