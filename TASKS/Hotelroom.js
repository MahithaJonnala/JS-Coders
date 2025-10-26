//Hotel Room
let roomType = prompt("Enter room type (Standard, Deluxe, Suite):").toLowerCase();
let nights = parseInt(prompt("Enter number of nights:"));
let rating = parseFloat(prompt("Enter customer rating (1-5):"));
let baseCost;
if (roomType === "standard") {
    baseCost = 1000;
} 
else if (roomType === "deluxe") {
    baseCost = 2000;
} 
else if (roomType === "suite") {
    baseCost = 3000;
} 
else {
    console.log("Invalid room type entered.");
    baseCost = 0;
}
let totalCost = baseCost * nights;
if (rating < 4) {
    let serviceCharge = totalCost * 0.10;
    totalCost = totalCost + serviceCharge;
    console.log("Service charge (10%) added due to low rating:" + serviceCharge.toFixed(2));
}
if (nights > 5) {
    let discount = totalCost * 0.05;
    totalCost = totalCost - discount;
    console.log("Long stay discount (5%) applied:" + discount.toFixed(2));
}
console.log("Total payable amount:" + totalCost.toFixed(2));
