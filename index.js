const display = document.getElementById("display");


function appendtoDisplay(input){   
    display.value += input
}

function clearDisplay(){
    display.value = ""
}
// the eval function takes an expression and evaluates it 
function calculate(){
    try{
display.value = eval(display.value)}
//^^ dangerous code, we need to catch its errors 
catch(errors){
    display.value = "Error";
}
}
