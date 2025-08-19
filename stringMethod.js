// String: immutable DT
var str = "aHello";
console.log(typeof str);
/*
1.Reference Error
2.Syntax Error
3.Type Error */
//property
console.log(str.length);
//Methods
console.log(str.toLowerCase());
console.log(str.toUpperCase());
console.log(str.charAt(0));//a
console.log(str.charCodeAt(0));//97
console.log(str.charAt(str.length-1));//0
console.log(str.at(-1));//0
console.log(str.includes("H"));//true casesensitive
console.log(str.slice(0,3));//aHe
console.log(str.slice(3,5));//ll
console.log(str.replace("a", "world"));
console.log(str.replaceAll("a", "world"));

var fname = "John";
var lname = "Deo";
console.log(fname.concat(lname));
console.log(fname.indexOf("k"));//-1
console.log(fname.indexOf("j"));//0

var trimmedData ="      hello       ";
console.log(trimmedData.length);//14
console.log(trimmedData.trim().length);//5

var padData = "hello";
console.log(padData.padStart("6","-"));//-hello
console.log(padData.padEnd("6","*"));//hello*

var  number = "8" ;
console.log(number.padStart(2,"0"));//0


// var  info = "monday";
// var info1=prompt("Enter the Day Name")
// if(info.toLowerCase()==info1.toLowerCase()){
//     prompt(" Day 1")
// }
// else{
//     prompt(" Invalid Day Name")
// }


// var day = prompt("Enter a Day Name");
// switch(day.toLowerCase()){
//     default:console.log("Invalid Day Name");
//     break;
//     case "monday":console.log("Day 1");
//     break;
//     case "tuesday":console.log("Day 2");
//     break;
//     case "wednesday":console.log("Day 3");
//     break;
//     case "thrusday":console.log("Day 4");
//     break;
//     case "friday":console.log("Day 5");
//     break;
//     case "saturday":console.log("Day 6");
//     break;
//     case "sunday":console.log("Day 7");
//     break;
   
    
    
// }