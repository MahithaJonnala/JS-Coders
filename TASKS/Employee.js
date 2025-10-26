//14.Employee Performance
let rating = prompt("Enter employee rating (Excellent, Good, Average):");
let experience = parseFloat(prompt("Enter experience in years:"));
let department = prompt("Enter department:");
let bonus = 0;
let remarks = "";
if (rating === "excellent" && experience > 5) {
    bonus = 20;
    remarks = "Outstanding";
} 
else if (rating === "good" && experience > 3) {
    bonus = 10;
    remarks = "Good";
} 
else if (rating === "average") {
    bonus = 5;
    remarks = "Needs Improvement";
} 
else {
    bonus = 0;
    remarks = "No bonus";
}
if (department === "sales") {
    bonus = bonus + 2;
}
console.log("Bonus Percentage: " + bonus + "%");
console.log("Remarks: " + remarks);
