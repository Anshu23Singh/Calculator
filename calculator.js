 let inp = document.querySelector("input");
 let btns = document.querySelectorAll("button");

 let exp = "";

 btns.forEach((button)=>{
    button.addEventListener("click", ()=>{

        let value = button.innerText;

        if(value==="C"){
            exp = "";
            inp.value = exp;
        }
        else if(value==="="){
            try{
                exp = eval(exp);
            inp.value = exp;
            }
            catch(e){
                exp = "error";
                inp.value = "";
            }
            
        }
        // else{
        //     exp = exp + value;
        //     inp.value = exp;
        // }
    });
 });
























let input = document.querySelector("input");
let buttons = document.querySelectorAll(".btn");

let expression = "";

// function to update screen
function updateDisplay(value) {
    input.value = value;
}

// function to clear calculator
function clearAll() {
    expression = "";
    updateDisplay("");
}

// function to calculate result
function calculate() {
    try {
        expression = eval(expression);
        updateDisplay(expression);
    } catch {
        updateDisplay("Error");
        expression = "";
    }
}

// function to handle button click
function handleButton(value) {
    if (value === "C") {
        clearAll();
    } 
    else if (value === "=") {
        calculate();
    } 
    else {
        expression += value;
        updateDisplay(expression);
    }
}

// add event listeners
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        handleButton(button.innerText);
    });
});

