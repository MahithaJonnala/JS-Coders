//6.Online Delivery
let orderValue = parseFloat(prompt("Enter your order value:"));
let isPremium = prompt("Are you a premium member? (Yes/No):");
let deliveryFee;
if (isPremium === "yes") {
    deliveryFee = 0;
    console.log("As a premium member, delivery is free!");
} 
else {
    if (orderValue < 200) {
        console.log("Delivery not available.");
    } 
    else {
        if (orderValue >= 200 && orderValue <= 500) {
            deliveryFee = 50;
            console.log("Delivery fee: ₹" + deliveryFee);
        } 
        else if (orderValue > 500 && orderValue <= 1000) {
            deliveryFee = 25;
            console.log("Delivery fee: ₹" + deliveryFee);
        } 
        else if (orderValue > 1000) {
            deliveryFee = 0;
            console.log("Delivery is free for orders above ₹1000!");
        } 
        else {
            console.log("Invalid order value entered.");
        }
    }
}
