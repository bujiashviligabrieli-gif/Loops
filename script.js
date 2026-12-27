
//-------------------N1---------------------

for(let i = 1; i <=20; i++){
    console.log("For Loop", i)
}

let j = 1

while (j <=20) {
    console.log("While Loop", j);
    j++;
}

//-------------------N2---------------------

let limit = +prompt("Enter a number:")

for (let k = 1; k <= limit; k++){
    if(k % 2 === 0){
        console.log( k, "even")
    }else{
        console.log( k, "odd")
    }
}

//-------------------N3---------------------

let maxNumber = +prompt("Enter Another Number");
let total = 0;

for (let step = 1; step <= maxNumber; step++) {
  total += step;
  console.log(total);
}

//-------------------N4---------------------

let baseValue = +prompt("Enter A Number One More Time")

for(let multiplier = 1; multiplier<=10; multiplier++){
    let product = baseValue * multiplier;
    console.log(baseValue + " x " + multiplier + " = " + product)
}

//-------------------N5---------------------


let lottery = Math.floor(Math.random() * 100) + 1;
let guess = +prompt("გამოიცანი რიცხვი (1-100):");

while (guess !== lottery) {
  if (guess < lottery) {
    console.log("მეტია");
    guess = +prompt("მეტია! სცადე თავიდან:");
  } else {
    console.log("ნაკლებია");
    guess = +prompt("ნაკლებია! სცადე თავიდან:");
  }
}

console.log("სწორია!");
