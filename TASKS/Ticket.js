//2.TICKET PRICE BASED ON AGE

let age=parseInt(prompt("Enter your age:"));
let ticketPrice=500
if(age<12){
   ticketPrice=ticketPrice/2;
   console.log(`Children Ticket Price : ${ticketPrice}`);
}
else if(age>=12 && age<=60){
    console.log(`Adults Ticket Price : ${ticketPrice}`);
}
else if(age>60){
    ticketPrice=ticketPrice-(ticketPrice*0.2);
    console.log(`Senior Ticket Price : ${ticketPrice}`);
}
else{
    console.log("Enter valid age.");
}
