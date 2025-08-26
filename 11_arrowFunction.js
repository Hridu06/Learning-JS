//arrow funtion include " This " function and to understand this we need to go object
//this will  refer the current contex in the object

const user ={
    username : "Hridoy",
    price : 999,

    welcomemassage : function(){
       // console.log(`${this.username}, welcome to the website `);
    }

}

//user.welcomemassage()

//user.username = "sam"
//user.welcomemassage()

//we cannot use this into the funtion

const chai = () => { // arrow function
    let username = "hriody"
    //console.log(this);
}
chai()

//basic arrow funtion
const addtwo = (num1, num2) => {
    return num1 + num2
}
console.log(addtwo(4,5));


//implesent return
const addto = (num1, num2) => (num1 + num2)
console.log(addto(4,5));
  