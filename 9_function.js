//function is a package that we can use as aand copy it as package 

function saymyname(){ //dfn of function
console.log("H"); 
console.log("r");
console.log("i");
console.log("d");
console.log("o");
console.log("y");
}

//saymyname()

// function addtwonumber(num1, num2){
//     console.log(num1 + num2);
// }
// addtwonumber(22, 33)

// function addtwonumber(num1, num2){
//     let result = num1 + num2
//     return result
// }
// const result = addtwonumber(22, 33)
// console.log("result : ", result);

function loginusermassage(username){
    if(username === undefined){
        console.log("Please Enter your username ");
        return
    }
    return `${username} just logged in`
}
// console.log(loginusermassage());

function calculatecartprice (val1, val2, ...num1){  // rest/spread ooperator. every item pack in a bundle then it will give a array that  is all collected item

    return num1
}

//console.log(calculatecartprice(2,43435,754,456));


const user = {
    Username : "Hriody",
    Price : 299
}

function handleObject(anyobject){
    //console.log(`User name is ${anyobject.Username} and the price is ${anyobject.Price}`);

}

handleObject(user)

const mynewarray = [100, 200, 300, 400]

function returnSecondValue(getArray){
    return getArray[2]
}

console.log(returnSecondValue(mynewarray));