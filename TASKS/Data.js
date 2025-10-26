//7.Data Usage
let datauseage = parseFloat(prompt("Enter your monthly data usage in GB:"));
let chosenPlan = prompt("Enter your current Plan:");
let recommendedPlan;
if (datauseage < 5) {
    recommendedPlan = "Basic Plan";
} else if (datauseage >= 5 && datauseage <= 20) {
    recommendedPlan = "Standard Plan";
} else if (datauseage > 20 && datauseage <= 50) {
    recommendedPlan = "Premium Plan";
} else {
    recommendedPlan = "Unlimited Plan";
}
if (chosenPlan === recommendedPlan) {
    alert("Good choice! Your plan matches your usage.");
} else {
    alert(`Your chosen plan ${ chosenPlan }may not suit your usage .Better to go with ${recommendedPlan}`);
}