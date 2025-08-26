
//var c = 300 // this is global scope
let a = 30
if (true){   // this is local scope {} means scope
    let a = 10
    const b = 20
    var c = 30 
    // console.log(a);
    // console.log(b);
    // console.log(c);
}

//console.log(a);
// console.log(b);
// console.log(c);

function one(){
    const username = "Hridoy"

    function two(){
        const website = "Youtube"
        // console.log(username);
        // console.log(website);
    }
    
   //two()
}
//one()

if (true){
    const username = "Hridoy"
    if(username === "Hridoy"){
        const website = " Youtube"
       //console.log(username + website);
    }
}

//++++++++++++++++interesting+++++++++++++

//addone() // if you declare funtion here of these syntex there will no error
function addone(num){
    return num + 1
}
console.log(addone(5)); 

// addtwo(7) // if you declare funtion here there will be error it is below function syntex
 const addtwo = function(num){
    return num + 2
}
console.log(addtwo(7));







