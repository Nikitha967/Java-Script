/*-------------------------------------Filter--------------------------------- */
const food=[
    {name:"Pizza",category:"Italian"},
     {name:"Burger",category:"American"},
      {name:"Pasta",category:"Italian"}
]
console.log(food.filter(f => f.category==="Italian"));/**{name: 'Pizza', category: 'Italian'}{name: 'Pasta', category: 'Italian'} */

/*---------------------------------------------------------------------- */
const products=[
    {name:"T-shirt",inStock:true},
     {name:"Shoes",inStock:false},
      {name:"shorts",inStock:false}
]
console.log(products.filter(p => p.inStock));/*{name: 'T-shirt', inStock: true}*/
/*---------------------------------------------------------------------- */
const events=[
    {title:"Meeting",date:new Date("2025-06-8")},
     {title:"webinar",date:new Date("2025-06-13")},
      {title:"Workshop",date:new Date("2025-06-09")},
    
]
console.log(events.filter(today =>today.date>new Date(Date())));/* {title: 'webinar', date: Fri Jun 13 2025 05:30:00 GMT+0530 (India Standard Time)}*/
/*---------------------------------------------------------------------- */
const students=[
    {name:"Asha",marks:85},
     {name:"Ravi",marks:30},
      {name:"Sneha",marks:65},     
]
console.log(students.filter(pass => pass.marks>=35));/*{name: 'Asha', marks: 85}{name: 'Sneha', marks: 65} */
/*---------------------------------------------------------------------- */
const product=[
    {name:"Phone",inStock:true,price:25000},
     {name:"Tablet",inStock:false,price:30000},
       
]
console.log(product.filter(stock =>stock.inStock).map(pro=>`${pro.name}:${pro.price}`));
/*---------------------------------------------------------------------- */
const users =[
    {name:"Raju",email:"raj@example.com",verfied:true},
      {name:"Diya",email:"diya@example.com",verfied:false},
]
console.log(users.filter(email =>email.verfied).map(s=>`${s.email}`));
/*---------------------------------------------------------------------- */
const jobs =[
    {title:"Frontend Developer",salary:60000},
    {title:"Intern",salary:15000},
    
]
console.log(jobs.filter(high=>high.salary>30000).map(ti=>ti.title));
/*---------------------------------------------------------------------- */
const movies =[
    {title:"Jawan",avaliable:true,rating:4.5},
    {title:"Old Movie",avaliable:false,rating:3.8},
    
]
console.log(movies.filter(m =>m.avaliable).map(t=>`${t.title}:${t.rating}`));
/*---------------------------------------------------------------------- */
