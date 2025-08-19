let arr=["apple","mango","kiwi","grapes"];
// let fruit1 = arr[1];//mango
// let fruit2 = arr[3];//grapes
// console.log(fruit1,fruit2);
//destructuring
let[,f1,,f2]=arr;
console.log(f1,f2);
 /*------------------------------------------------------------------- */
 let evenNumber =[2,4,6,8,10,12];
 let[e1,e2,e3,,,e4]=evenNumber;
 console.log(e1,e2,e3,e4);//2 4 6 12
 /*------------------------------------------------------------------- */
 let num =[2,4,[1,3],6,[5,9]];
//  let[n1,n2,[n3,],n4,[n5]]=num;//2 4 1 6 5
 let[n1,n2,[,n3],n4,[,n5]]=num;//2 4 3 6 9
 console.log(n1,n2,n3,n4,n5);
 /*-------------------------------------------------------------------- */
 //write a program to swap 2 numbers
 let swap =[10,20]
 let[,a]=swap;
 let[b,,]=swap;
 console.log(a,b);//20 10
 /*-------------------------------or----------------------------------- */
 let a1=10;
 let b1=20;
 [a1,b1]=[b1,a1];
 console.log(a1);
 console.log(b1);//20 10
 /*-------------------------------------------------------------------- */
 //function with destructuring
 function demo([name,,,sal]){
    console.log(`hey my name is ${name} my salary is ${sal}`);
 }
 demo(["pavini",23,"SE",20000])//hey my name is pavini my salary is 20000
 

 




