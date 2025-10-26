//4.Temperature
let temperature=parseFloat(prompt("Enter the temperature:"));
if(temperature <10){
    console.log("It's freezing cold,wear a jacket");
}else if(temperature >=10 && temperature <=25){
    console.log("Cool weather,perfect for outdoor activities");
}else if(temperature >25 && temperature <=35){
    console.log("Warm day,stay hydrated");
}else{
        console.log("It's too hot,avoid going out in the afternoon");

}