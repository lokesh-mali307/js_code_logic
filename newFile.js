// let n1 = 5;
// let n2 = 11;
// console.log(n2/n1);

// let user = "@lokesh";
// let password = "1234";

// if(user === "@lokesh" && password === "1234"){
//     console.log("welcome");
// }
// else{
//     console.log("invalid credinestional");
// }


// let year = 2023;
// if(year % 4 === 0 && year % 100 !== 0 || year % 4000 === 0){
//     console.log(`this year is leap year = ${year}`);
// }
// else{
//     console.log(`this year is not `)
// }

// let s = "lokesh";
// let sub = s.substring(1,4);
// console.log(sub);


// let arr = [1,2,3,4,5,6];
// for(i=1; i <= arr.length; i++){
//     console.log(i);
// }

// arr.forEach((value,index) => {
//     console.log(index, value)
// });


// let arr = [10,20,30,40];
// let sum = 0;
// arr.forEach(item => {
//     sum += item;
// });
//  console.log(sum);



//   const cal = (a, b,open) => open(a,b);

// function add(a, b){
//     return a + b;
// }
// function multi(a, b){
//     return a * b;
// }
// console.log(cal(10,20,add));
// console.log(cal(10,20,multi));



// const arr = ["lokesh","suresh","shyam","mohen"]
// console.log(arr);

// console.log(arr[1])
// console.log(arr[3])

// console.log(arr.length)

// const arr = [1,2,3,4,5];
// let sum = 0;
// arr.forEach(element => {
//  sum = element + sum;
// });
// console.log(sum);


// const arr = [2,4,56,43,67];
// let max = arr[0];
// arr.forEach(item =>{
//     if(item > max) max = item
// });
// console.log(max);

// let min = arr[0];
// arr.forEach(item => {
//     if(item < min) min = item
// });
// console.log(min);

// const arr = [2,4,5,33,44,67,66];
// const evenarr = [];
// arr.forEach(item =>{
//     if(item % 2 === 0) evenarr.push(item)
// });
// console.log(evenarr);

// const arr = [1,2,3,4,5,6,7];


// let email = "";
// let password = "123422";
// if(trim.email && password.length >= 6){
//     console.log("login successful");
// }else{
//     console.log("invalid credinctail");
// }

// function CheckNum(num){
//     if(num % 2 === 0){
//         console.log("number is even",num);
//     }else{
//         console.log("number is odd",num);
//     }
// }
// CheckNum(3);








// let rev = "";
// function reverse(str){
// for(let i = str.length - 1; i >= 0; i--){
//     rev += str[i];
// }
// console.log(rev);
// }
// reverse("lokesh");




// let arr = [10,20,5,9,100,50];
// let max = 0;
// function findMax(arr){
// for(let i = 0; i < arr.length; i++){
//     if(arr[i] > max){
//         max = arr[i];
//     }
// }
// console.log(max);
// }
// findMax(arr);


// function vowelCount(str){
// let count = 0;
// let v = ['A','E','I','O','U','a','e','i','o','u'];
// for(let i = 0; i < str.length; i++){
//     for(let j = 0; j < v.length; j++){
//         if(str[i] === v[j]){
//             count++;
//         }
//     }
// }
// console.log(count);
// }
// vowelCount("aeiwww");



// function checkpalindrome(str){
//     let rev = "";
//     for(let i = str.length - 1; i >= 0; i--){
//         rev += str[i];
//     }
//     if(str === rev){
//         console.log("palindrome");
//     }else{
//         console.log("not palindrome");
//     }
// }
// checkpalindrome("madam");



// function calculate(num1, num2, operation){
//     add = (num1, num2) => num1 + num2;
//     sub = (num1, num2) => num1 - num2;
//     mul = (num1, num2) => num1 * num2;
//     div = (num1, num2) => num1 / num2;
// }
// let result = calculate(10, 20, add);
// console.log(result);

// let str = "madam";
// let rev = "";
// for(let i = str.length - 1; i >= 0; i--){
//     rev += str[i];
// }
// if(str === rev){
//     console.log("palindrome");
// }else{
//     console.log("not palindrome");
// }

// let arr = [10,20,5,9,100,501];
// let max = 0;
// for(let i = 0; i < arr.length; i++){
//     if(arr[i] > max){
//         max = arr[i];
//     }
// }
// console.log(max);


let num = 3;
if(num < 1){
    console.log("number is not prime");
}
else{
    for(i = 2; i < num; i++){
        if(num % i === 0){
            console.log("number is not prime");
            break;
        }
        else{
            console.log("number is prime",num);
        }
    }
}
