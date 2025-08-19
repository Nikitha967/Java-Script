//scope with respect to function 
//var/let/const variable declared  before function //golbal scope
//parameter and variable declared inside function have local scope
// let x = 10;
// function demo(a,b){
//     let z = 90;
//     console.log(x);//10
//     console.log(z);//90
//     console.log(a);//undefined
//     console.log(b);//undefined
    
// }
// demo();
//  console.log(z);//error
//   console.log(a);//error
//    console.log(b);//error
/**------------------------------------------------------------------------- */
// let y =100;
// function demo1(){
//     let y =90;
//     console.log(y);//90
// }
// demo1();
 // console.log(y);//100
 /**---------------------------------------------------------------------------- */
// function outer(){
//     function inner(){
//         let x = 10;
//         console.log(x);//10   
//     }
//     inner();
//     console.log(x);//error
// }
// outer();
/*------------------------------------------------------------------------------ */
// let x=100;
// function outer(){
//     function inner(){
//         console.log(x);
//     }
//     inner();
// }
// outer();
/*------------------------------------------------------------------------------ */

// function parent(){
//     let x =10;
//     function child(){
//         console.log("hello");
//         console.log(x);//parent forms a closure
//     } 
//     child();
// }
// parent();
/*------------------------------------------------------------------------------ */

function parent(){
    let x =10;
    return function child(){
        console.log("hello");
        console.log(x);//parent forms a closure
    };
}
//console.log(parent());//undefined
parent()();
/*------------------------------------------------------------------------------ */

