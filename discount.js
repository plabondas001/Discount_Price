let shirt = 800;
let pent = 1200;
let tShirt = 500;

// discount price of shirt 
let shirtDiscount = shirt * 20 / 100;
let shirtPrice = shirt - shirtDiscount;

// discount price of pent 
let pentDiscount = pent * 15 / 100;
let pentPrice = pent - pentDiscount;

// discount price of tShirt
let tShirtDiscount = tShirt * 5 / 100;
let tShirtPrice = tShirt - tShirtDiscount;

// total price 
let totalPrice = shirtPrice + pentPrice + tShirtPrice;
console.log(totalPrice);
