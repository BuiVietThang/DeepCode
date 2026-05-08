// giả lập 1 stack bằng array trong js
// push là thêm phần tử vào cuối stack, pop là xóa phần tử ở cuối stack
let stack = [];
// thêm phần tử vào cuối stack
export function pushStack(stack, element) {
  stack.push(element);
  return stack;
}

// lấy và xóa phần tử đỉnh ngăn xếp
export function popStack(stack) {
  if (isEmpty(stack)) {
    return null; // nếu stack rỗng, trả về null
  }
  return stack.pop(); // xóa và trả về phần tử ở cuối stack
}

// xem phần tử ở đỉnh mà không xóa ở ngắn xếp
export function peekStack(stack) {
  if (isEmpty(stack)) {
    return null; // nếu stack rỗng, trả về null
  }
  return stack[stack.length - 1]; // trả về phần tử ở cuối stack mà không xóa
}

export function isEmpty(stack) {
  return stack.length === 0;
}
// lấy ra kích thước của stack
export function sizeStack(stack) {
  return stack.length;
}
// xóa tất cả phần tử trong stack
export function clearStack(stack) {
  stack.length = 0;
  return stack;
}

// duyệt stack
export function printStack(stack) {
  if (isEmpty(stack)) {
    console.log("Stack rỗng");
    return;
  }
  console.log("Stack ( đỉnh -> đáy ) " + stack.join(" <-- ")); // in các phần tử của stack, ngăn cách bằng " -> "
  console.log("Phần tử đỉnh Stack: " + peekStack(stack)); // in phần tử ở đỉnh stack
}
const helperStack = {
  push: pushStack,
  pop: popStack,
  peekStack,
  isEmpty,
  sizeStack,
  clearStack,
  printStack,
};
export default helperStack;
