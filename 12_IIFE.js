//Immediately invoked function ecpression
//named IIFE
(function chai(){
    console.log(`DB connected`);
})(); // To avoid global polution we will use IIFE
// must use semi-colon 
//Unamed IFFE and Paramiterized IFFE
((name) => {
    console.log(`DB Connected Two ${name}`);
})("Hriody")

