//            let number = 0;
//            if(number < 0){
//                console.log("number is negative =",number);
//            }
//            else if(number > 0){
//                console.log("number is positive = ",number);
//            }
//            else{
//                console.log("number is zero = ",number)
//            }

//            let marks = 77;
//            if(marks <= 100 && marks >= 80){
//                console.log("grad = A");
//            }
//            else if(marks <= 80 && marks >= 60){
//                console.log('grad = B');
//            }
//            else if(marks <= 60 && marks >= 40){
//                console.log("grad = C");
//            }
//            else{
//                console.log("Fail");
//            }


//            let num = 5;
//            if(num % 2 == 0){
//                console.log("number is even");
//            }else{
//                console.log("number is odd");
//            }


//            let age = 12;
//            if(age >= 18){
//                console.log("you are elegiable for voting");
//            }else{
//                console.log("you are not elegiable");
//            }



//            let day = 4;
//            switch(day){
//                case 1:
//                    console.log("Monday");
//                break;

//                case 2:
//                    console.log("Tuesday");
//                break;

//                case 3:
//                    console.log("wednesday");
//                break;

//                case 4:
//                    console.log("Thursday");
//                break;
    
//                 case 5:
//                    console.log("Friday");
//                break;

//                 case 6:
//                    console.log("Satarday");
//                break;

//                 case 7:
//                    console.log("sunday");
//                break;
//            }


//           /* ====================== 
//               Loop stmt            */

//            for(let i=1; i <= 100; i++){
//                console.log(i);
//            }

//           let num = 4;
//           let f = 1;
//           if(num > 0){
//               while(num > 1){
//                   f = f*num;
//                   --num;
//               }
//               console.log(f);
//           }


//           let i = 1;
//           do{
//               if(i % 2 == 0){
//               console.log(i);
//               }
//               ++i
//           }
//           while(i <= 10)


//          let profile = {
//              fullname:"prince",
//              address:"jaipur",
//              password:"12345"
//          }
//          for(let key in profile){
//              console.log(key,profile[key]);
//          }


//          arr = [10,20,40,30];
//          for(let item of arr){
//              console.log(item);
//          }



//         function say(){
//             console.log("hello world");
//         }
//         say();


//        function addnum(num1,num2){
//            console.log("add two number",num1+num2);
//        }

//        addnum(10,20);



//       function add(num1,num2){
//           return num1 + num2;
//       }
//       console.log(add(10,40));

//       question 1
//      function checklarzernumber(num1,num2){
//          if(num1 > num2){
//              console.log("num1 is larger = ",num1);
//          }
//          else{
//              console.log("num2 is larger = ",num2);
//          }
//      }
//      checklarzernumber(20,40);


//       question 2
//      let num = prompt("enter a number");
//      function checkoddeven(num){
//          if(num % 2 == 0){
//              console.log("number is even = ",num);
//          }else{
//              console.log("number is odd = ",num);
//          }
//      }
//      checkoddeven(num);


//       questin 3
//      let str = prompt("enter a string");
//      function strlength(str){
//          console.log("length of string = ",str.length);
//      }
//      strlength(str);

//       question 4
//      let arr = [10,20,30,40];
//      function arrsum(arr){
//          let sumitem = 0;
//          for(let i of arr){
//               sumitem += i;
//          }
//          console.log("sum of array items = ",sumitem);
//      }
//      arrsum(arr);

//       question 5

//      let n = prompt("enter a number for factorial");
//      function factorial(n){
//          let fact = 1;
//          for(let i = n; i >= 1; i--){
//              fact = fact * i;
//          }
//          console.log("factorial of number = ",fact);
//      }
//      factorial(n);


//     const obj = {
//         fullname:"lokesh",
//         address:"jaipur"
//     }

//     function handleobj(carrobj){
//         console.log(obj);
//     }
//     handleobj(obj);


//    const arr = [10,20,30,40];
//    function handlearr(array){
//        return array[1];
//    }
//    console.log(handlearr(arr));


//    Expersion function 
//   export let fun = function(fullname){
//       console.log("hello",fullname);
//   };



//  const arrowfun = (num1,num2) => num1 + num2;
//  console.log(arrowfun(5,10));


// let add = (Num1,Num2) => Num1 + Num2;
// console.log(add(20,30));


// function demo(){
//     console.log(this);
// }
// demo();


// normal function
// function demo(){
//     console.log("demo function ");
// }
// demo();

// // Arrow function 
// const arrowfun = (num1,num2) => {
//     console.log("arrow function =",num1 + num2);
// }
// arrowfun(10,20);

// // anonymous function
// const anonymousfun = function(){
//     console.log("anonymous function");
// }
// anonymousfun();

// //invoked function
// const invokedfun =  function(){

// }

// function test(num1,num2){
//   return num1+num2   
// }
// let ans=test(20,30);
// console.log(ans);

// const fun = (a,b) =>  a + b;
//  let res = fun(10,20);
//  console.log(res);

//  function show(){
//     console.log(this);
//  }
//  show();


let slides = document.querySelector(".slides");
let images = document.querySelectorAll(".slides img");

let index = 0
let total = images.length;
console.log(total,"total image count")

document.getElementById("next").onclick = () => {
  index++;
  console.log(`next called index=${index}`)

  if (index >= total) {
   console.log(`condition check ${index}=index and total=${total}`)
    index = 0; 
    console.log(index,"=index")
  }

  slides.style.transform = `translateX(-${index * 600}px)`;
  console.log("sildes.style.transform=",slides.style.transform)
};

document.getElementById("prev").onclick = () => {
  index--;

  if (index < 0) {
    index = total - 1; 
  }

  slides.style.transform = `translateX(-${index * 600}px)`;
};
