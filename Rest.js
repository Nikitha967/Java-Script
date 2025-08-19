//single..
 /*
 1.Function Parameter
 2.Destructuring  */
 /*-------------------------------------------------------------------------- */
 /*Destructuring  */
 let arr=[10,20,30,40,50,60,70,80,90,100]
 let [c1,,...c2]=arr
 console.log(c1);//10
 console.log(c2);//[30, 40, 50, 60, 70, 80, 90, 100]
 /*--------------------------------------------------------------------------- */
 let obj={
    a:10,
    b:20,
    c:30,
    x:40,
    y:50,
    z:60,
 };
 let{b,c,...rest}=obj;
 console.log(b);//20
 console.log(c);//30
 console.log(rest);//{a: 10, x: 40, y: 50, z: 60}
  /*------------------------------------------------------------------------- */
 //Function Parameter
function demo(...sum){
    let data =sum.reduce((a,b)=>a+b);
    console.log(data);  
};
demo(1,2,3,4,5,6,7,8,9,10);//55
/*--------------------------------------------------------------------------- */
function dem(...sum){
    let data =sum.filter(a=>a%2!=0);
    console.log(data);  
};
dem(1,2,3,4,5,6,7,8,9,10);//55
/*-------------------------------------------------------------------------------- */
function groupwords(start,...rest){
// console.log(`start:${start},rest:${rest}`);
return{
    s:start,
    r:rest,
}
}
console.log(groupwords("apple","banana","cherry","date"));

