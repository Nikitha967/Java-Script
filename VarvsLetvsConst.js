// //default scope
// var a=10;//global scope
// let b=20;//script scope
// const c = 30;//script scope

//create a scope

//block scope
/*
{
    var a=10;
    console.log(a);//10
    
}
console.log(a);//10

{
    let b=20;
    console.log(b);//20
    
}
 console.log(b);//Reference Error

*/
 //declaration and initilizatiom
//  var a; //dec
//  a=10;//init
//  console.log(a);//accessing
 ////dec without init can be done in var and let 
 //dec  init must be done in the same line
 

 var a =10;
 let b= 20;
 const c = 30;
console.log(a);//10
console.log(b);//20
console.log(c);//30
console.log(window.a);//10
console.log(window.b);//undefined
console.log(window.c);//undefined
