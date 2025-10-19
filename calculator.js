
let justCalculated = false;
const digits= document.querySelector(".digits");
const screen = document.querySelector(".screen");
digits.addEventListener("click", display);
function display(event){
   if (event.target.matches(".x.back")){
        screen.innerText = screen.innerText.slice(0, -1);
    }
    else if (event.target.matches(".x.clear")){
        screen.innerText="";
        }
    else  if (event.target.matches(".x")){
        if (justCalculated) {
      screen.innerText = ""; // clear old result
      justCalculated = false; // reset the flag
    }
        screen.innerText += event.target.innerText;
    }
}


const calc = document.querySelector(".calc");
calc.addEventListener("click", calculate);
//starts to calculate after = is clicked.

function calculate(){
    //changes the string 'x' and '&divide' to operators.
    function normalize (){
    const expression = screen.innerText;  
    return expression.replace(/x/g,"*").replace(/&divide/g,"/").replace(/÷/g, "/") ;
}
//seperates the function into tokens.
function split(){
    const newexpression = normalize();
    return newexpression.match(/\d+|\+|\-|\/|\*/g);
}
//convert the numbers in the string type to number data type. 
let newexpression1 = split();
newexpression1 = newexpression1.map(token => (/[/+\-*/]/).test(token)? token: Number(token));
//this loop handles the multipication and the division.
for (let i=0;i < newexpression1.length;i++) {
    if (newexpression1[i] === "*"||newexpression1[i] === "/"){
        const num1 = newexpression1[i-1];
        const num2 = newexpression1[i+1];
        let num;
        if (newexpression1[i] === "*"){
             num = num1 * num2;
            }else{
             num = num1 / num2;
            }
        newexpression1.splice(i-1,3,num);//removes the operator and numbers calculated and replace them with the new num.
            i--;
          }
    
     }
     //this loop is to calculate the addition and subtraction.
     result = newexpression1[0];
     for (let i = 1;i < newexpression1.length; i += 2){
        const operator = newexpression1[i];
        const num2 = newexpression1[i+1];
        if( operator === "+"){result += num2}else
        {result -= num2}
     }
 screen.innerText = result;
 justCalculated = true;
}

