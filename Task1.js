function yes(){
    alert("hey! Very Good")
}
let btn = document.getElementById("no")
btn.addEventListener("mouseover",()=>{
    // document.body.style.background="red";
    let x=Math.random() * 200;
    let y=Math.random() * 200;
     btn.style.transform=`translate(${x}px,${y}px)`
});
