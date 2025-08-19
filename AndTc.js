/*
case1:if LHS is false return LHS
case2:if Rhs is true return RHS */


/*x  y  x&&y
  0  0    0
  0  1    0
  1  0    0
  1  1    1
 */
/*False 0 null undefined NaN */

console.log(true&&false);//false
console.log(false&&true);//false
console.log(7&null);//null
console.log(""&&3);//""
console.log(3&&4);//4
console.log(3&&7&&4);//4
console.log(""&&4&&""&&null&&3&&2&&4);




