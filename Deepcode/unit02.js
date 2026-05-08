"use strict"; //
// tìm hiểu về function trong js
// 1- function declaration
// 2- function expression
// 3- arrow function

//  return chỉ dùng trong function

//  function declaration
let d = 10; // biến toàn cục
function sum(a, b) {
  return a + b; // trả về kết quả của phép cộng a và b, trả về dòng function và không chạy nữa
  let c = 100; // biến cục bộ
}
let result = sum(5, 10);
console.log(result);

// function expression
let add = function (a, b) {
  return a + b;
};

// arrow function
let addArrow = (a, b) => a - b; // nó return luôn trong dòng đó rồi

// viết và kiểm tra số nguyên tố cố định từ arrow function
let isPrime = (num) => {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};
console.log(isPrime(7));
console.log(isPrime(8));

// array trong js
let arr = [
  [1, 2, 3, 4, 5],
  ["a", "b", "c"],
  [true, false, true],
];
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);

//  out và ref
//  kiểu dữ liệu dành cho array
// comsole.log(arr[0][0]); // 1
// console.log(arr[0][1]); // 2
// console.log(arr[0][2]); // 3
// console.log(arr[0][3]); // 4
// console.log(arr[0][4]); // 5

let numberarray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// tính tổng các số trong mảng vận dụng filter và reduce
let sumOfEvenNumbers = numberarray
  .filter((num) => num % 2 === 0)
  .reduce((acc, num) => acc + num, 0);
console.log(sumOfEvenNumbers);
