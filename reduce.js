let arr =[10,20,30,40,50];
console.log(
    arr.reduce((initial,nextValue,index,orArr)=>{
        return initial +nextValue;
    })
);
/*---------------------------------------------------------------------- */
const products =[
    {name:"Shrit",price:1000,inStock:true},
    {name:"Jeans",price:2000,inStock:false},
    {name:"Jacket",price:3000,inStock:true},
    {name:"Shoes",price:2500,inStock:true},
]
console.log(products.filter(stock => stock.inStock).map(disc=>disc.price-disc.price*0.1).reduce((cur,next)=>cur+next));
/*---------------------------------------------------------------------- */
let fruits =["apple","kiwi","apple","mango"];

/*---------------------------------------------------------------------- */
/*---------------------------------------------------------------------- */
/*---------------------------------------------------------------------- */