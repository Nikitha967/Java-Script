

let ordering=callback=>{setTimeout(() => {console.log("Ordering A Pizza")}, 1000);callback();}
let orderPlace=callback=>{setTimeout(() => {console.log("Place an Order")}, 2000);callback();}
let cook=callback=>{setTimeout(() => {console.log("Wating for it to cook")}, 3000);callback();}
let deliver=callback=>{setTimeout(() => {console.log("Deliver it")}, 4000);callback();}
let eat=callback=>{setTimeout(() => {console.log("Eating the Pizza")}, 5000);callback();}

ordering(()=>{
    orderPlace(()=>{
        cook(()=>{
            deliver(()=>{
                 eat(()=>{});
            });
        });
    });
});






