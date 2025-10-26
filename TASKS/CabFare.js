//Cab Fare
let distance=parseInt(prompt("Enter the distance:"));
let time=parseInt(prompt("Enter the ride time:"));
let promoInput=prompt("Do you have a promo code (Yes/No?):");
let fare;
let hasPromo;
if (distance<5){
    fare=100;
}
else if(distance>=5 && distance<=15){
    fare=150;
}
else{
    fare=250;
}
if(time>=22 || time<5){
    fare=fare+(fare*0.20);
}
if (promoInput === "yes") {
    fare = fare - (fare * 0.10); 
}
else{
    console.log("promocode is not applicable");
}
console.log("Total cab fare: " + fare.toFixed(2));
