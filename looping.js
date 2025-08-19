/* let str = "hello world";
 for(let i=0;i<str.length();i++){
     console.log(i);
     console.log(str.charAt(i)); 
 }
 let arr=[10,20,30,40,50];
for(let i=0;i<str.length();i++){
   console.log(i);
     console.log(arr[i]); 
 }*/
//for in & for of

let arr =[10,20,30,40,50];
console.log(arr);
//for (variable in iterator)
for(let i in arr){
console.log(i);
}
//for (variable of iterator)
for(let i of arr){
console.log(i);
}
