// shift là xóa phân tử ở đầu hàng đợi, push là thêm phân tử vào cuối hàng đợiq
// triển khai arr = queue : biến 1 mảng thành queue
let queue = [];
// thêm phân tử vào cuối hàng đợi
export function enqueue(queue, element) {
  queue.push(element);
  return queue;
}
// xóa phần tử ở đầu hàng đợi
export function dequeue(queue) {
  if (isEmpty(queue)) {
    return null; // nếu hàng đợi rỗng, trả về null
  }
  return queue.shift(); // xóa và trả về phần tử ở đầu hàng đợi
}
export function isEmpty(queue) {
  return queue.length === 0;
}

// xóa phần tử cuối hàng đợi
export function rear(queue) {
  if (isEmpty(queue)) {
    return null; // nếu hàng đợi rỗng, trả về null
  }
  return queue[queue.length - 1]; // trả về phần tử ở cuối hàng đợi
}
// lấy ra kích thước của queue
export function size(queue) {
  return queue.length;
}

// xem phần tử đầu tiên không cần xóa nó
export function front(queue) {
  if (isEmpty(queue)) {
    return null; // nếu hàng đợi rỗng, trả về null
  }
  return queue[0]; // trả về phần tử ở đầu hàng đợi
}
export function printQueue(queue) {
  if (isEmpty(queue)) {
    return null;
  }
  console.log("Queue ( dau -> cuoi ): " + queue.join(" <-- ")); // in các phần tử của hàng đợi, ngăn cách bằng " -> "
  console.log("Phần tử cuối Queue: " + rear(queue)); // in phần tử cuối hàng đợi
  console.log("phàn tử đầu Queue: " + front(queue)); // in phần tử đầu hàng đợi
}
export const helperQueue = {
    enqueue,
    dequeue,
    rear,
    size,
    front,
    isEmpty,
    printQueue
}
