// // let number = 0;
// // if(number < 0){
// //     console.log("number is negative =",number);
// // }
// // else if(number > 0){
// //     console.log("number is positive = ",number);
// // }
// // else{
// //     console.log("number is zero = ",number)
// // }

// // let marks = 77;
// // if(marks <= 100 && marks >= 80){
// //     console.log("grad = A");
// // }
// // else if(marks <= 80 && marks >= 60){
// //     console.log('grad = B');
// // }
// // else if(marks <= 60 && marks >= 40){
// //     console.log("grad = C");
// // }
// // else{
// //     console.log("Fail");
// // }


// // let num = 5;
// // if(num % 2 == 0){
// //     console.log("number is even");
// // }else{
// //     console.log("number is odd");
// // }


// // let age = 12;
// // if(age >= 18){
// //     console.log("you are elegiable for voting");
// // }else{
// //     console.log("you are not elegiable");
// // }



// // let day = 4;
// // switch(day){
// //     case 1:
// //         console.log("Monday");
// //     break;

// //     case 2:
// //         console.log("Tuesday");
// //     break;

// //     case 3:
// //         console.log("wednesday");
// //     break;

// //     case 4:
// //         console.log("Thursday");
// //     break;
    
// //      case 5:
// //         console.log("Friday");
// //     break;

// //      case 6:
// //         console.log("Satarday");
// //     break;

// //      case 7:
// //         console.log("sunday");
// //     break;
// // }


// /* ====================== 
//     Loop stmt            */

// // for(let i=1; i <= 100; i++){
// //     console.log(i);
// // }

// let num = 4;
// let f = 1;
// if(num > 0){
//     while(num > 1){
//         f = f*num;
//         --num;
//     }
//     console.log(f);
// }


// let i = 1;
// do{
//     if(i % 2 == 0){
//     console.log(i);
//     }
//     ++i
// }
// while(i <= 10)


let profile = {
    fullname:"prince",
    address:"jaipur",
    password:"12345"
}
for(let key in profile){
    console.log(key,profile[key]);
}


arr = [10,20,40,30];
for(let item of arr){
    console.log(item);
}