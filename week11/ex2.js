let number = prompt("Enter a nummber");
let output = "";
if(number <= 10){
    for(let i = 1; i <= 11; i++){
        output += "lab 10<br>";
    }
    document.getElementById("output").innerHTML = output;
}