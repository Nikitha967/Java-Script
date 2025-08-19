//Syntax
/* var/let/const onjName = {
    key: value,
    key: value,
    '
    '
    '
    '
    etc
}*/

//encryption vs hashing
var car={
     brand:"Swift",
     color:["Red","White","Black"],
     price:"45lakh",
     millage:"25Kmpl",
     speed:"300 kmph",
     fuel:"petrol",
     capacity:7,
     avaliable:true,
        }
        console.log(car);
        console.log(car.millage);
        //update
        car.speed="320 kmph"
        console.log(car);
        //add
        car.discount="30%",
        console.log(car);
        delete car.fuel;
        console.log(car);
        
        
        
        

var employee={
    Name:"nikitha",
    Role:"developer",
    Salary:75000,
    Gender:"Female",
    "D-O-B":"20/10/2003",
    "D-O-J":"03-08-2025",
    Address:{
        plotno:10,
        colony:"nutancolony",
        area:"new bowenpally",
        pin:"500011"
    }
}
console.log(employee["D-O-B"]);
console.log(employee.Address.plotno);


        