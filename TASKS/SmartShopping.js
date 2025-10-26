//12.Smart Shopping
let cartAmount=parseInt(prompt("Enter total cart amount:"));
let memType=prompt("Enter membership type(Silver,Gold,Platinum):");
let coupon=prompt("Do you have a coupon? (Yes/No):");
let discount=0;
if(memType==="Silver"){
 discount=0.05;
}
else if(memType==="Gold"){
    discount=0.10;
}
else if(memType==="Platinum"){
    discount=0.15;
}
else{
    console.log("No Discount.");
}
let amountAfterMembership = cartAmount - (cartAmount * discount);
if (coupon === "yes") {
    amountAfterMembership = amountAfterMembership - (amountAfterMembership * 0.05);
}
console.log("Final payable amount:" + amountAfterMembership.toFixed(2));