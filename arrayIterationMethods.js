let arr = [10,20,30,40,50];

//map() vs forEach()
/* arr.map(function (variable,index,orArr){
    console.log(variable);
      console.log(index);
        console.log(orArr);
    
})
arr.forEach(function (variable,index,orArr){
    console.log(variable);
      console.log(index);
        console.log(orArr);
    
})*/
let convertedDataMap=arr.map(res=>res-1)
console.log(convertedDataMap);//newarray

let convertedDataForEach=arr.forEach(res=>res-1)
console.log(convertedDataMap);//undefined

let x= [1,2,3,4,5];
//output=[1,3,5,7,9]
let convertedMap=x.map((val,ind)=>val+ind)//let convertedMap=x.map((val,ind)=>(val*2))
console.log(convertedMap);//newarray
// let arrayOfObject = [

// {
//     carName:"bmw",
//     carPrice:20000,
// },
// {
//     carName:"benz",
//     carPrice:30000,
// }

// ]
// arrayOfObject = arrayOfObject.map(res =>{
// return{
//     carName:res.carName,
//     carPrice:res.carPrice - 5000,
//     };
// });
// console.log(arrayOfObject);

