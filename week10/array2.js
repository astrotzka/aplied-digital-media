let array = ["book", "computer", "shoe", "chair"];
let item = prompt("Enter item");
let outEl = document.getElementById("output");
if(array.indexOf(item) >= 0){
    outEl.textContent = "found";
}else{
    outEl.textContent = "not found";
}