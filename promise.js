let object= new Promise((resolve,reject)=>{
    let food="Panipoori";
    if(food=="Panipoori")
    {
        resolve("Successfull...");
    }
    else
    {
        reject("failed...");
    }

})
object.then(res=>console.log(res));//it will use when conditio is true
object.catch(err=>console.log(err));//it will use when conditio is false

let promise1=new Promise((resolve,reject)=>{
    let obj="Dress"
    if(obj=="Dress")
    {
        resolve("Dress");
    }
    else{
        reject("Not dress");
    }
})
promise1.then(res=>console.log(res));
promise1.catch(err=>console.log(err));
Promise.all([object,promise1]).then((result)=>{//it will be use when we want a
// ll the promesis 
    console.log(result);
})
Promise.race([object,promise1]).then((result)=>{//it will be returns first promise
    console.log(result);
})
Promise.allSettled([object,promise1]).then((result)=>{
    console.log(result);//it returns complete information about the promises
})
Promise.any([object,promise1]).then((result)=>{
    console.log(result);//it returns first promise
})