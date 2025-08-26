//for of

 const arr = [1, 2, 3, 4]

for (const num of arr) {
    //console.log(num);
}

//Maps
// map is not iteratable(loop)
const map = new Map()  // map will print only unique value

map.set('BD', "Bangladesh")
map.set('IN', "India")
map.set('IN', "India")
map.set('UK', "United kindgdom")
map.set('UK', "United kindgdom")
map.set('USA', "United state of America")
map.set('USA', "United state of America")
//console.log(map);

//for of 
for (const [key, Value] of map) {
    //console.log(key ,':-', Value);
}

//object doesnt work with for of
//now we will use for in loop

const myobj = {
    js : 'javascript',
    oop : 'Object oriented program'
}
for (const key  in myobj) {
    //console.log(key, myobj[key]);
}

// for array we will use for of loop and for object we will use for in loop


//++++++++ for each loop +++++++++++very much used for database

const coding = ["js","js","js","js","js","js",]
coding.forEach(function(item){
    //console.log(item);
})

//arrow function

coding.forEach((item)=> {
    //console.log(item);
})

function printme(item){
    //console.log(item);
}
coding.forEach(printme)

coding.forEach((item, index, arr)=> {
    //console.log(item, index, arr);
})



//important 

const mycode =[{
    langname : "javascript",
    langfile : "js"
},
{
    langname : "javascript",
    langfile : "js"
},
{
    langname : "javascript",
    langfile : "js"
}] 

mycode.forEach((item)=>{
    //console.log(item.langname);
})

//filter

// const mynums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const nums = mynums.filter((num)=> num>4)
// //console.log(nums);

// using filter to find num or use condition
// const mynums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const nums = mynums.filter((num)=>{ // condition
//     return num > 4  // we have to write return
// }) 
// console.log(nums);

// using for each loop


const mynums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const newnums = []

mynums.forEach((num)=>{
    if (num>5) {
    newnums.push(num)
        
    }
})

//console.log(newnums);

//Map

const mynumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

//const newnumbers = mynumbers.map((num)=> {return num + 10})
const newnumbers = mynumbers
        .map((num)=> num * 10)
        .map((num)=> num + 1)
        .filter((num)=> num >= 40)

//console.log(newnumbers);

//reduce
//with function
const array1 = [1, 2, 3]
 
const mytotal = array1.reduce(function (acc, curval){
    console.log(`acc : ${acc} and curval : ${curval}`);
    return acc + curval
}, 0)
//console.log(mytotal);

// with array function
const mytotal1 = array1.reduce((acc, currval)=> acc+currval, 0)
//console.log(mytotal);

const shoppingcart = [
    {
        coursename : "Data science",
        price : 2657
    },
    {
        coursename : "python",
        price : 2999
    },
    {
        coursename : "c++",
        price : 1999
    },
    {
        coursename : "science",
        price : 299
    },
]

const priceToPay = shoppingcart.reduce((acc, item)=> acc  + item.price,0)
console.log(priceToPay);








