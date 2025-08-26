const name = "Hriody"
const repocount = 50

//console.log(`My name is ${name} and my repository is ${repocount}`);

const gamename = new String('Hridoy')

//console.log(gamename[0]);
//console.log(gamename.__proto__);
//console.log(gamename.length);
//console.log(gamename.charAt('3'));
//console.log(gamename.toLocaleUpperCase());
//console.log(gamename.indexOf('y'));

const newString = gamename.substring(0, 4)
//console.log(newString);
const anotherString = gamename.slice(-8, 3)
//console.log(anotherString);

const newStringone = "          hriody      "
//console.log(newStringone);
//console.log(newStringone.trim());

const url = "htpps://hriody.com/hriody%20Hossain"

console.log(url.replace('%20','-'));
console.log(url.includes('hridoy'));



