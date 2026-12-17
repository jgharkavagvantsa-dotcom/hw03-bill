// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);

const leftover = bill % friends;
const share = (bill - leftover) / friends;

const isEven = friends % 2 === 0;

const canPay = wallet >= share && bill > 0;

console.log("Bill:", bill);
console.log("Each pays:", share);
console.log("Leftover:", leftover);
console.log("Friends count even?", isEven);
console.log("Wallet enough and bill > 0?", canPay);

console.log(Number("ten"));
// (Number("ten") არის NaN, რადგან "ten" ციფრებით ჩაწერილი რიცხვი არ არის