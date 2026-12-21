
function btnAdd() {
    let num1=document.getElementById("txtNum1");
    let num2=document.getElementById("txtNum2");
    let tot=parseInt(num1.value) + parseInt(num2.value);
    output.innerText="Output is: " + tot;


}


function btnSub() {
    let num1=document.getElementById("txtNum1");
    let num2=document.getElementById("txtNum2");
    let sub=parseInt(num1.value) - parseInt(num2.value);
    output.innerText="Output is: " + sub;


}