


let classData = document.getElementsByClassName("demo");
console.log(classData);
// classData[0].style.color="red";
// classData[0].style.textAlign="center";
// classData[0].style.textTransform="lowercase";
// classData[0].style.textDecoration="underline";

//Short Hand
classData[0].style.cssText=`
color:red;
text-Align:center;
text-Transform:lowercase;
text-Decoration:underline;
`;

