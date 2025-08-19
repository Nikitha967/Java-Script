//JSON ----
// let api =fetch("https://jsonplaceholder.typicode.com/users");
// console.log(api);//promise
//status code:200
// api.then(res=>{
//     let x = document.getElementsByTagName("h1");

//     x[0].innerHTML=`fullfill the result${res}`;
// })

// api.then(res=>console.log(res.status));//reponse will be ther in the form of boady readable stream 200 json()--convert to jsn format
// api.catch(err=>console.log(arr));
/*let jsonResponse=api.then(res=>res.json());
console.log(jsonResponse);
jsonResponse.then(data=>{
    console.log(data);
    data.map(data=>{
        console.log(data.name);
    })
});
api.catch(err=>console.log(err));*/
/*-------------------------------------------------------- */
/*let jsonResponse=api.then(res=>res.json());
console.log(jsonResponse);
jsonResponse.then(data=>{
    console.log(data);
    
let ele=document.createElement("div");
document.body.appendChild(ele);
data.map(data=>{
    console.log(data.name);
    ele.innerHTML+=`<p>${data.name}</p>` 
})});
*/
/*------------------------------------------ */
/*let api2 =fetch("https://jsonplaceholder.typicode.com/users")
api2.then(user=>user.json()).then(data=>console.log(data));
api.catch(err=>console.log(err));*/
/*----------------------------------------------------------------------- */
let apis =fetch("https://fakestoreapi.com/products");
console.log(apis);


apis.then(res=>res.json()).then(data=>{
    console.log(data);
    let ress=data.filter(filtering=>{
        // console.log(filtering);
       return filtering.rating.rate>=4;
    });
    console.log(ress);
    
   ress.map(filter=>
   {console.log(filter);
   
     let container=document.getElementById("container");
    container.innerHTML+=`<img src=${filter.image} alt="">
    <strong>${filter.rating.rate}</strong>`;
   })
});
apis.catch(err=>console.log(err));




