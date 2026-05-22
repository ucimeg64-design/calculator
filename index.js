let display = document.getElementById("display");


let current = "";
let save = 0;
let temdeg = "";
function clickNumber(param){
    current = current + param;
    display.textContent = current

}
 function uildel(param){
    save = Number(current);
    current = "";
    temdeg = param;
 }


 function tentsuu(){
    if(temdeg == "+"){
        sum = save + Number(current);
        display.textContent = sum;
    }else if(temdeg == "*"){
        sum = save * Number(current);
        display.textContent = sum;
    }else if(temdeg == "/"){
        sum = save / Number(current);
        display.textContent = sum;
    }
 }

 function remove(){
    display.textContent = 0;
    current = "";
    save = 0;
 }
 