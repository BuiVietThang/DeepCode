// các ví dụ làm việc với stack
import Stack from "./Stack.js";
// đảo ngược chuỗi sử dụng stack
function reverseString(str) {
  const myStack = [];
  for (let char of str) {
    Stack.push(myStack, char);
  }
  // lấy các phần tử từ stack để tạo chuỗi đảo ngược
  let reversedStr = "";
  while (!Stack.isEmpty(myStack)) {
    reversedStr += Stack.pop(myStack);
  }
  return reversedStr;
}
console.log(reverseString("Hello, World!")); // Output: !dlroW ,olleH
// chuyển đổi số thập phân sang nhị phân sử dụng stack
function decimalToBinary(decimal = 0) {
  const myStack = [];
  if (decimal === 0) {
    return "0";
  }
  while (decimal > 0) {
    Stack.push(myStack, decimal % 2);
    decimal = Math.floor(decimal / 2);
  }
  let binaryStr = "";
  while (!Stack.isEmpty(myStack)) {
    binaryStr += Stack.pop(myStack);
  }
  return binaryStr;
}
console.log(decimalToBinary(10)); // Output: 1010
console.log(decimalToBinary(42)); // Output: 101010
console.log(decimalToBinary(255));
// kiểm tra tính hợp lệ của dấu ngoặc hợp lệ không
function isValidParentheses(str) {
  const myStack = [];
  const parenthesesMap = {
    "(": ")",
    "{": "}",
    "[": "]",
  };
  for (let char of str) {
    if (parenthesesMap[char]) {
      // nếu đúng là các kí tự mở ngoặc thì đẩy vào stack
      Stack.push(myStack, char);
    } else if (char === ")" || char === "}" || char === "]") {
      // nếu là kí tự đóng ngoặc thì kiểm tra với phần tử đỉnh stack
      if (Stack.isEmpty(myStack)) {
        return false; // nếu stack rỗng mà gặp dấu đóng thì không hợp lệ
      }
      const top = Stack.pop(myStack); // lấy phần tử đỉnh stack
      if (parenthesesMap[top] !== char) {
        return false; // nếu dấu đóng không khớp với dấu mở thì không hợp lệ
      }
    }
  }
  return Stack.isEmpty(myStack);
}
console.log(isValidParentheses("()")); // Output: true
console.log(isValidParentheses("()[]{}")); // Output: true
console.log(isValidParentheses("(]")); // Output: false
console.log(isValidParentheses("([)]")); // Output: false
console.log(isValidParentheses("{[]}")); // Output: true
