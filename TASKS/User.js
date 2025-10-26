//1.USER PURCHASE
let amount=parseInt(prompt("Purchase Amount:"));
let discount=0;
let Message="";
if(amount<1000){
    discount=0;
    Message="No discount.";
}
else if(amount>=1000 && amount<2000){
    discount= amount*0.10;
    Message="10% discount.";
}
else if(amount>=2000 && amount<5000){
    discount=amount*0.20;
    Message="20% discount.";
}
else{
    discount=amount*0.30;
    Message="30% discount and free delivery";
}
let finalamount=amount-discount;
 console.log(`Purchase Amount: ${amount.toFixed(2)}`);
console.log(`Discount Applied: ${discount.toFixed(2)}`);
console.log(`Final Amount: ${finalamount.toFixed(2)}`);
console.log(`Delivery Charged: ${Message}`);