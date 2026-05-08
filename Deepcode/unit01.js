// Biến trong js
/* kiểu dữ liệu trong js
 */
let name = "Nguyen Van A";
let age = 20;
let isStudent = true;
// int n = 10; java, c++ c#
var address = "123 Nguyen Trai";
const PI = 3.14;
// PI = 3.1415; // lỗi vì PI là hằng số
let money; // undefined
let type = typeof name; // string
console.log(type);
console.log(name);
console.log(age);
console.log(isStudent);
console.log(address);
console.log(PI);
console.log(money);

let test = 10 / 0;
console.log(typeof test);

let fullAddress = `
ha noi ${name}
`;
console.log(fullAddress);
//
let a = 10;
let b = "20";
let z = a - b;
console.log(z, typeof z);
// giá trị trong " " sẽ được tự động ép kiểu dữ liệu sang dạng số;

// Toán tử
// == so sánh giá trị
// === so sánh giá trị và kiểu dữ liệu
let x = 10;
let y = "10";
console.log(x == y);
console.log(x === y);

let x = 10;
let y = 9;
let k = ++x + --y + x++ + y++ - --x + ++y;
//      11  +   8 + 11  + 8   - 11  + 9
console.log(k);

// vòng lặp while
let whileIndex = 0;
while (whileIndex < 5) {
  console.log(whileIndex);
  whileIndex++;
}

// vòng lặp for
for (let i = 0; i < 5; i++) {
  console.log(i);
}

//  vòng lặp do while
let doWhileIndex = 0;
do {
  console.log(doWhileIndex);
  doWhileIndex++;
} while (doWhileIndex < 5);

// try catch
try {
  let a = 10 / 0;
  console.log(a);
} catch (error) {
  console.log("Lỗi: " + error.message);
} finally {
  console.log("Kết thúc try catch");
}

// if else
let score = 85;
if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else if (score >= 60) {
  console.log("D");
} else {
  console.log("F");
}
