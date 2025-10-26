//15.Smart Traffic
let vehicleType = prompt("Enter vehicle type (Car, Bike, Truck, Bus):");
let speed = parseFloat(prompt("Enter speed of the vehicle (km/h):"));
let roadType = prompt("Enter road type (Highway, City):");
let fine = 0;
let speedLimit;
if (roadType === "highway") {
    speedLimit = 80;
} 
else if (roadType === "city") {
    speedLimit = 50;
} 
else {
    console.log("Invalid road type entered.");
    speedLimit = 0;
}
if (speed > speedLimit && roadType === "highway") {
    fine = 1000;
} 
else if (speed > speedLimit && roadType === "city") {
    fine = 1000 * 2; 
} 
else {
    fine = 0; 
}
if ((vehicleType === "truck" || vehicleType === "bus") && fine > 0) {
    fine = fine + (fine * 0.50);
}
if (fine > 0) {
    console.log("Total Fine: ₹" + fine.toFixed(2));
} 
else {
    console.log("Safe Driving – No Fine");
}
