//synchronous:blocking of code
/*console.lo("boiling the water");
 console.log("started preapring a dish");
 console.log("washing  the vessels");*/

/*------------------------------------------------------ */
//asynchronous:non-blocking of code
console.log("started boiling water");
setTimeout(() => {
    console.lo("boiling the water");
}, 5000);
console.log("started preapring a dish");
console.log("washing  the vessels");

