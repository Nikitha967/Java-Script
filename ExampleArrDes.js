const now = new Date();
let data=[now.getDate(),now.getMonth()+1,now.getFullYear()]
let[date,month,year]=data;
console.log(`Today date:${date}/${month}/${year}`);//Today date:14/6/2025
/*----------------------------------------------------------------------- */
//Parsing CSV-like Data
const csvRow ="John,23,Developer";
let[na,age,role]=csvRow.split(",");
console.log(`${na} is a ${role} aged ${age}`);
/*-------------------------------------------------------------------------- */
const coordinates=[12.9716,77.5946];
let[long,lati]=coordinates;
console.log(`{Latitude ${long},Longitude ${lati}}`);// {Latitude 12.9716,Longitude 77.5946}
/*=-------------------------------------------------------------------------- */
const people=[
    ["Alice","Designer"],
    ["Bod","Developer"],
    ["Carol","Maganer"],
]
for ( [ename,job] of people ) {
    console.log(`${ename} is a ${job}`);//Alice is a Designer  Bod is a Developer  Carol is a Maganer
}
/*-------------------------------------------------------------------------------- */

let months=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","mar","dec"]
let emonth= new Date().getMonth();
// console.log(edate);
console.log(months[emonth]);//jun
/*---------------------------------------------------------------------------------- */


