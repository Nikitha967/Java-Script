console.log(window);
console.log(window.document);//http://127.0.0.1:5500/16-6-25/Dom.html
console.log(typeof document);//object
console.log(window.document===document);//true
//manuiplate
console.log(document);
console.log(document.head);
//update dynamically title
console.log(document.title);//jspiders
console.log(document.body);
document.title="traning Institue";
// document.body.style.backgroundColor ="red";
// document.body.style.backgroundColor ="orange";
function teal(){
document.body.style.backgroundColor="teal";
}
function orange(){
document.body.style.backgroundColor="orange";
}
function green(){
document.body.style.backgroundColor="green";
}
function linear(){
    document.body.style.backgroundImage="linear-gradient(pink,lightblue)";
}





