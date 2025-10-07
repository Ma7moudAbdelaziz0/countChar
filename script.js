let textArea=document.getElementById("textarea");
let labelTotal=document.getElementById("total-counter");
let labelRemaining=document.getElementById("remaining-counter");

textArea.onkeyup=()=>{
    const counter=textArea.value.length;
    const remaining=50-counter;

    labelTotal.innerText=counter;
    labelRemaining.innerText=remaining;
}