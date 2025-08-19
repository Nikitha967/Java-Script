// Type Casting
//1.Explicit Type Casting
// console.log(Number(true));//1
// console.log(Number(false));//0
// console.log(Number("7"));//7
// console.log(Number("leela"));//NaN

var num1 = Number(prompt("Enter a First  Number"));
var num2 = Number(prompt("Enter a Second Number"));
//var add =Number(num1)+Number(num2);
console.log(num1+num2);

//Implicit typecasting  with +
/*
String--not-->keyword
true-->1 & false-->0
 */
console.log(2+3);//5
console.log("2"+"3");//23
console.log(2+"3");//23
console.log(2+2+"7");//47
console.log(1+true);//2
console.log(true+false);//1
console.log(2+"true");//2true
console.log("3"+2+2);


//all operators except +
// string-convert-> number
console.log(2-"1");//1
console.log("5"*"8");//40
console.log(5*"pavani");//NOT a Number/
console.log(5 - "false");//NaN
console.log(5-false);//5
console.log("5"-false);//5
console.log(NaN+NaN);//NaN
console.log(NaN+3);//NaN
console.log(NaN*7);//NaN
console.log(undefined+undefined);//NaN
console.log(NaN+undefined);//NaN













