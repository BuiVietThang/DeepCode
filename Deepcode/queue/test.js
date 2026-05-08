import { helperQueue } from "./queue.js";
let myQueue = [];
helperQueue.enqueue(myQueue, 10);
helperQueue.enqueue(myQueue, 20);
helperQueue.enqueue(myQueue, 30);
helperQueue.printQueue(myQueue);

let first = helperQueue.front(myQueue);
let last = helperQueue.rear(myQueue);
console.log("Phần tử đầu hàng đợi: " + first);
console.log("Phần tử cuối hàng đợi: " + last);
let size = helperQueue.size(myQueue);
console.log("Kích thước hàng đợi: " + size);
let removedElement = helperQueue.dequeue(myQueue);
console.log("Phần tử đã xóa khỏi hàng đợi: " + removedElement);
helperQueue.printQueue(myQueue);

helperQueue.dequeue(myQueue, 30); // chỉ xóa được ông đứng đầu tiên của queue
helperQueue.printQueue(myQueue);
