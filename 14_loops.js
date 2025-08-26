// for loop

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }
for (let i = 0; i < 5; i++) {
    const element = i;
    if (element == 3) {
        //console.log("3 is best number");
    }
    //console.log(element);
}

for (let i = 1; i <= 5; i++) {
    //console.log(`Tables of ${i}`);
    for (let j = 1; j <= 10; j++) {
        //console.log(`inner loop value ${j} and outer loop ${i}`);
        //console.log( i + "*" + j + "=" + i*j);
    }

}
let DC = ["flash", "Batman", "Superamn"]
//console.log(`DC Heros are :`);
for (let index = 0; index <DC.length; index++) {
    const element = DC[index];
    //console.log(`${element}`);
}


// Break and Continue

// for (let i = 1; i < 10; i++) {
//     if(i==6){
//         //console.log(`Detected Fav Num 6`);
//         break
//     }
    
//     //console.log(`value of i is ${i}`);
// }
// for (let i = 1; i < 10; i++) {
//     if(i==6){
//         //console.log(`Detected Fav Num 6`);
//         continue
//     }
    
//     //console.log(`value of i is ${i}`);
// }


// While and Do While loop
let i = 1
while (i<=10) {
    //console.log(`value is : ${i}`);
    i=i+2;
}


let DC2 = ["flash","batman", "superman"]
//console.log("DC2 heros : ");
let arr = 0;
while (arr < DC2.length) {
    //console.log(`${DC2[arr]}`);
    arr++;
}

//Do while loop
let score =1
do {
    //console.log(`${score}`);
    score++
} while (score <= 10);








