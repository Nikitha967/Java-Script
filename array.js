//Muti Value Data Types
/* 1.Array ------[]
2.Object---------{}
3.Function-------()
*/

var homo = [1,2.3,-77,999,99];
var hetro =["apple",23,null,true]
console.log(homo);
console.log(hetro);
//console.log(typeof homo);---object✔️
//mutable data type
var arr = [10,40,true,false,null,"hii"]
//retrive paticular value from array we will be using index number, Syntax:-arrayName[Index Number]
console.log(arr[1]);
console.log(arr[4]);
console.log(arr[arr.length-1]);
//add or update
arr[6]="karunya"//add
console.log(arr);
arr[0]="karun"//update
console.log(arr);
arr[10]="some data"//✔️✔️
console.log(arr);//['karun', 40, true, false, null, 'hii', 'karunya', empty × 3, 'some data']
console.log(arr[7]);//undefined
delete arr[0]
console.log(arr);
console.log(arr[0]);//undefined
var even =[2,4,6,8,10];
console.log(even);
console.log(even[1]);
var nested =[[1,2,[4,5,[6,[7,8]]]]]
console.log(nested.length);
console.log(nested[0][2][0]);
console.log(nested[0][2][2][1][1]);













