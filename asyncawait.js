/*let pr = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("payment was done")
    },5000);
reject("failed");
    
});
async function demo() {
  //  pr.then(res=>console.log(res));
   try{
     let res = await pr;
    console.log(res);
    console.log("thank you for the payment");
   }
   catch(err){
    console.log(err);
    
   }
   finally{
    console.log("i will be executed even if it is  try or catch");
    
   }
}
demo();*/
/*-------------------------------------------------------------------- */

  async function demo() {

let apis =await fetch("https://jsonplaceholder.typicode.com/users");
console.log(apis);
let jsonData= await apis.json();
console.log(jsonData);

  }
  demo();