let pr = new Promise ((resolve,reject)=>{
if(true){
    resolve("it was succesfully resolved")
}
else{
    reject("failed");
}
});
console.log(pr);
pr.then(res=>{
    let x = document.getElementsByTagName("h1");

    x[0].innerHTML=`fullfill the result${res}`;
});
