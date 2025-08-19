let x =[10,20,40,2,1,3];
//ascending order
let asc=x.sort((a,b)=>a-b);//[1, 2, 3, 10, 20, 40]
console.log(asc);

//descending order
let dec=x.sort((a,b)=>b-a);//[40, 20, 10, 3, 2, 1]
console.log(dec);
