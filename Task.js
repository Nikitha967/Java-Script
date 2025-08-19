let num =[1,2,3,4,5]//[1, 4, 9, 16, 25]
let square=num.map(res=>res*res);
console.log(square);
/**--------------------------------------------------------------- */
const  user =[//['Alice', 'Bob', 'Charlie']
    {name:'Alice',age:25},
    {name:'Bob',age:30},
    {name:'Charlie',age:25},
]; 
const names =user.map(user=>user.name);
console.log(names);
/**--------------------------------------------------------------- */
const number =[10,20,30,40,50];//[0, 20, 60, 120, 200]
let multi=number.map((val,ind)=>val*ind)
console.log(multi);
/**--------------------------------------------------------------- */
const numbers =[1,2,3,4,5,6,7,8,9,10];//[1, 9, 25, 49, 81]
console.log(numbers.filter(odd=>odd%2!==0).map(res=>res*res));
/**--------------------------------------------------------------- */
const items =['Item1','Item2','Item3'];
console.log(items.map(interpolate=>`<li>${interpolate}</li>`));
/**--------------------------------------------------------------- */
const n =[1,-2,3,-4,5];
console.log(n.map(res=>(res>0? -res:res)));
/**--------------------------------------------------------------- */
let cart = [
    {
        item: 'Laptop',price:1200,quantity:1},
       {item: 'phone',price:800,quantity:2} ,
        {item: 'Tablet',price:600,quantity:3} 
]
console.log(cart =cart.map(res =>{
return{
   item:res.item,
   price:res.price*res.quantity,
    };
}));
/**----------------------------------------------------------------x */
