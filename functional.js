/*functional programming

1.Higher Order Function
2.CallBack Function
*/
/* accept and passed */
function a(fp){
    console.log("a called");
    console.log(fp);
    fp();
}
a(function b(){
    console.log("b called");
    
});12