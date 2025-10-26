// 6.Hospital
let patient_age = parseInt(prompt("Enter the patient age:"));
let health_issue = prompt("Enter health issue:");
if (health_issue == "Emergency") {
    console.log("Send to emergency room immediately");
} else if (patient_age < 10) {
    console.log("Route to pediatric section");
} else if (patient_age >= 10 && patient_age <= 60) {
    console.log("Route to general section");
} else {
    console.log("Senior citizen");
}