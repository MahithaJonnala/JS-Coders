//5. Bank loan
let income=parseInt(prompt("Enter the salary:"));
let age=parseInt(prompt("Enter age:"))
if(age < 18){
    console.log("You must have atleast 18 years")
}
else if(income < 20000){
    console.log("The user is not eligible");
}else if(income >=20000 && income <= 50000){
    console.log("The user is eligible for a personal loan");
}else if(income >50000){
    console.log("Eligible for both personal and home loan");
}else{
    console.log("Invalid")
}