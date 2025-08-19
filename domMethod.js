let imgSrcs=[
    {
        img:"https://tse3.mm.bing.net/th?id=OIP.r2-cmnQfrJ0yebqdat34iAHaFj&pid=Api&P=0&h=180",
        alt:"img1",
    },
       {
        img:"https://tse3.mm.bing.net/th?id=OIP.r2-cmnQfrJ0yebqdat34iAHaFj&pid=Api&P=0&h=180",
        alt:"img2",
    },
    {
        img:"https://tse3.mm.bing.net/th?id=OIP.r2-cmnQfrJ0yebqdat34iAHaFj&pid=Api&P=0&h=180",
        alt:"img3",
    },
]
/*let imgSrcs=[
    "https://tse3.mm.bing.net/th?id=OIP.r2-cmnQfrJ0yebqdat34iAHaFj&pid=Api&P=0&h=180",
    "https://tse3.mm.bing.net/th?id=OIP.r2-cmnQfrJ0yebqdat34iAHaFj&pid=Api&P=0&h=180",
    "https://tse3.mm.bing.net/th?id=OIP.r2-cmnQfrJ0yebqdat34iAHaFj&pid=Api&P=0&h=180",
]*/
// console.log(imgSrcs);
// let images = document.images;
// console.log(images);
// images[0].src=imgSrcs[0];
// images[1].src=imgSrcs[1];
// images[2].src=imgSrcs[2];

// for(let i =0;i<images.length;i++){
// images[i].src=imgSrcs[i];
// }

// imgSrcs.map((res,ind)=>{
//     console.log(res);
//     images[ind].src=res.img;   

// });

let placeholders =[{place:"username"},{place:"password"},{place:"mobileno"}];
// console.log(document.forms);

// console.log(document.forms[0][0]);
// document.forms[0][0].placeholder=placeholders[0];
// document.forms[0][1].placeholder=placeholders[1];
// document.forms[0][2].placeholder=placeholders[2];

placeholders.map((res,index)=>
{
    console.log(res);
    document.forms[0][index].placeholder=res.place;
}
);
function home(){
  open("./app.html")
}