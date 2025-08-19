//spread
/*Indivudual

1.Combining
2.Copying*/
let arr1=[10,20,30,40];
let arr2=[50,60,70,80];
let arr3=[...arr1,...arr2];
console.log(arr3);//combning
/*---------------------------------------------- */
let obj1={
    x:10,
};
let obj2={
    y:20,
};
let obj3={...obj1,...obj2};
console.log(obj3);//combining
/*------------------------------------------------ */
let str ="Nikitha";
console.log(...str);//spread
/*------------------------------------- */
let string=[12,3,45]
let copy=[...string];
console.log(copy);
/*--------------------------------------------------- */
let obj=[
    {
      product:"apple",
      price:20,
      id:2,
    },
     {
      product:"kiwi",
      price:40,
      id:3
    },
     {
      product:"orange",
      price:60,
      id:4
    },
];
console.log(obj.map(m=>{
    return{
       ...m,
        id:m.id,
    }
}));


