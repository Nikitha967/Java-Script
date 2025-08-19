// //nested function
// function outer(){
//     console.log("outer function");
//     function inner(){
//         console.log("inner function");
//         function sub1(){
//             console.log("sub1 called");
            
//         }
//         sub1();
//     }
//     inner();
    
// }
// outer();

// let outer = function(){
//     console.log("outer");
//     let inner = function(){
//         console.log("inner");
        
//     }
//     inner();
// }
// outer();
console.log("start");
function f1(){
    console.log("f1");
    
}
console.log("GEC");
function f2(){
    console.log("f2");
    f1();
    console.log("F2");
}
f2();
console.log("GEC");
console.log("Stop");



