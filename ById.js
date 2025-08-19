

// function getData(){
// let username = document.getElementById("username").value
// let password = document.getElementById("password").value
// console.log(username);
// console.log(password);
// }

    var otp = "";
for(var i=0;i < 4 ;i++)
{ 
    var random = Math.floor(Math.random()*10);
    otp+=random
}
function getotp(){
    console.log(otp);
    
}
function validateOtp(){
    let userOTP = document.getElementById("userOTP").value;
    if(userOTP===otp){
        console.log("OTP is Valid");
        
    }
    else{
        document.getElementById("message").innerText="Invalid OTP"
      
    }
}



 