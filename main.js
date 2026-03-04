const principal = document.getElementById("principal");
const rate = document.getElementById("rate");
const time = document.getElementById("time");

const trigger = document.getElementById("button");
trigger.addEventListener("click", ()=>{ 

    // console.log("my button",)

console.log("Your investment amount is N" + principal.value);
console.log("at the rate of "+ rate.value + "%");
console.log( "within " + time.value + "years");


let p = Number(principal.value);
let r = Number(rate.value);
let t = Number(time.value);

const interest = Number(p * r * t / 100);
console.log("Your interest is N" + interest);

const totalAmount = Number(p + interest);
console.log("Total amount is N" + totalAmount);

    // console.log("After " + t + "years, at an interest rate of " + r + "%, the total amount will be N" + totalAmount);

document.getElementById("result").innerHTML = "After " + t + "years, at an interest rate of " + r + "%, the total amount will be N" + totalAmount;

});

