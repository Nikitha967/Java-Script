const students =["Asha","Ravi","Meena"]/*"1.Asha" "2.Ravi" "3.Meena" */
console.log(students.map((i,index)=> `${index +1}.${i}`));
/*---------------------------------------------------------------------- */
const formInputs =[
    {name:"email", value :"test@gmail.com"},
    {name:"password", value :"123456"}

]
//console.log(formInputs.map((v)=>`${v.name}: "${v.value}" `));
console.log(formInputs.map(input=>{
    return{
        [input.name]: input.value,
    }
})
);// ['email: "test@gmail.com" ', 'password: "123456" ']
/*---------------------------------------------------------------------- */
let fruit = "apple";
let obj ={
    [fruit]:"red",// {apple: 'red'}
};
console.log(obj);//
/*---------------------------------------------------------------------- */
const apiUser=[
    {id:1,fullname:"John Doe"},
     {id:2,fullname:"John Smith"},
]
console.log(apiUser.map(username=>username.fullname.replace(" ","_")));

/*---------------------------------------------------------------------- */
const rating=[5,4,3]
console.log(rating.map(star=>"⭐".repeat(star)));
/*---------------------------------------------------------------------- */
const cart =[
    {item:"Pizza",quantity:2},
    {item:"Coke",quantity:3},
]
console.log(cart.map(merge=>`${merge.quantity} x ${merge.item}`));
/*---------------------------------------------------------------------- */
    const phonenumber=["8179099720","8523058628"]
    phonenumber.map(security=>`${security.slice(0,2)}*********${security.slice(-2)}`)


