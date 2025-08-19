/*console.log(window.setTimeout)

 setTimeout(function(){
    console.log("hey hii everyone i will be visible after 5 secs");
    
 },5000)*/
let data =setInterval(function(){
    console.log("hey hii everyone i will be visible after 2 secs");
    
 },2000)

 /*setTimeout(()=> confirm("Do You Want to allow  Notification"),10000);*/

 //clearInterval(data);
function test(){
    clearInterval(data)
}