//7.Electricty Bill estimator
let units_consumed=parseInt(prompt("Enter the no.of units consumed:"));
let total_amount=0;
let message="";
const min_charge=50;
const normal=5;
const higher=10;
const penalty=200;
if(units_consumed < 100){
    total_amount=min_charge;
    message="Minimum charges only";
}else if(units_consumed >=100 && units_consumed <=300){
    total_amount=units_consumed*normal;
    message="Normal consumption rate applied";
}else if(units_consumed > 300 && units <=500){
    total_amount=units_consumed*higher;
    message="Higher rate applied";
}else if(units_consumed > 500){
    total_amount=(units_consumed * higher)+penalty;
}else{
    message="invalid";
}
console.log(Units_consumed: ${units_consumed});
console.log(Totalamount: ${total_amount});
console.log(message);