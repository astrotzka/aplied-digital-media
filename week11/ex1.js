let number = prompt("Enter a nummber");
let output = "";
if(number >= 1 && number <= 20){
    for(let i = 1; i <= number; i++){
        output += "lab 10<br>";
    }
    document.getElementById("output").innerHTML = output;
}