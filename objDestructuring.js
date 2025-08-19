let obj ={
    name:"Geetha",
    age:22,
    salary:20000,
};
let {salary,name}=obj;
console.log(salary,name);
/*---------------------------------------------------------- */
let nestedobj={
    ename:"Shella",
    age:16,
    salary:"enemployed",
    education:{
        ssc:8.5,
        inter:9.3,
        rating:{
            commun:"good",
            technical:"excelent",
        }
    },
    hobbies:["reels","kDrama","cooking"]
}
let{ename,education:{ssc,inter,rating:{technical}},hobbies:[h1,,h2]}=nestedobj;
console.log(ename,ssc,inter,technical,h1,h2);
/*------------------------------------------------------------- */


