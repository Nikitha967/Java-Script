

//Nested Call Back
/*function displayData(callback){
    console.log("Display Page");
    callback();
}
function cartPage(callback){
    console.log("Cart Page");
    callback();
}
function paymentPage(callback){
    console.log("Payment Page");
    callback();
}
function summaryPage(){
    console.log("Summary Page");
}

displayData(()=>{
     
    cartPage(()=>{
        
        paymentPage(()=>{
           
            summaryPage(()=>{
                
                
            });
        });
    });
});
*/
/*------------------------------------------------------------------------------------------------------ */

let displayData=callback=>{console.log("Display Page");callback();};
     
 let   cartPage =callback=>{console.log("Cart Page");callback();};
        
       let paymentPage=callback=>{console.log("Payment Page");callback();};
           
          let  summaryPage=callback=>{console.log("Summary Page");callback();            
};

displayData(()=>{
     
    cartPage(()=>{
        
        paymentPage(()=>{
           
            summaryPage(()=>{
                
                
            });
        });
    });
});





