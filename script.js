//example 1
// input="JavaScript";
// console.log(input.length);

//example 2
// let str=25;
// let checkNumber=str;
// if(typeof checkNumber === "number"){
//     console.log("true");
// }
// else{
//     console.log("false");
// }

//example 3
// let str="123";
// let convertToNumber=Number(str);
// console.log(convertToNumber);

//example 4
//by already given input
// let a=10;
// let b=20;
// if(a>b){
//     console.log("a is greater than b");
// }
// else if(a==b)
// {
//     console.log("both are equal");
// }
// else{
//     console.log("a is not greater than b");
// }
//by taking input from user
// let a=Number(prompt("Enter the value of a"));
// let b=Number(prompt("Enter the value of b"));
// if(a>b){
//     console.log("a is greater than b");
// }
// else if(a==b)
// {
//     console.log("both are equal");
// }
// else{
//     console.log("a is not greater than b");
// }

//example 5
//by already given input
// let firstName="Rahul";
// let lastName="Sharma";
// let fullName=firstName+" "+lastName;
// console.log("Full name is: "+fullName);

//taking input from user
// let firstName=prompt("Enter your first name");
// let lastName=prompt("Enter your last name");
// let fullName=firstName+" "+lastName;
// console.log("Full name is: "+fullName);

//FUNCTION


//example 1
// function add(a,b) {
//     let sum=a+b;
//     return sum;
// }
// let result=add(10,20);
// console.log("The sum is: "+result);

//example 2
// const square = (num) => num * num;
// let result=square(5);
// console.log("The square is: "+result);

//example 3
// const checkNum=(num)=>{
//     if(num%2==0)
//     {
//         console.log("num is even ");

//     }
//     else{
//         console.log("num is odd");
//     }
// };
// checkNum(7);
// // let num=Number(prompt("Enter a number"));
// // checkNum(num);

//example 4
// function celciusToFahrenheit(celsius) {
//     let fahrenheit = (celsius * 9/5) + 32;
//     return fahrenheit;
// }
// function fahrenheitToCelsius(fahrenheit) {
//     let celcius = (fahrenheit - 32) * 5/9;
//     return celcius;
// }
// console.log(celciusToFahrenheit(100));
// console.log(fahrenheitToCelsius(98));

//example 5
const multiply = (num1, num2) => num1 * num2;
console.log(multiply(5, 10));