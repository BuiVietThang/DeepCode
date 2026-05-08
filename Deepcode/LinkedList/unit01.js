// Định nghĩa 1 node trong linkedlist ( tạo ra 1 phần tử trong danh sách liên kết )
function Node(value) {
  this.value = value; // value là giá trị của phần tử
  this.next = null; // next là con trỏ liên kết giữa các phần tử
}
// thêm vào đầu danh sách 1 phần tử
function insertAhead(head, value) {
  const newNode = new Node(value);
  newNode.next = head; // liên kết phần tử mới với phần tử hiện tại
  return newNode; // trả về phần tử mới làm head của danh sách
}
// thêm vào cuối danh sách 1 phần tử
function insertEnd(head, value) {
  const newNode = new Node(value);
  if (!head) {
    return newNode; // nếu danh sách rỗng, phần tử mới trở thành head
  }
  let current = head;
  while (current.next) {
    current = current.next; // di chuyển đến phần tử cuối cùng
  }
  current.next = newNode; // liên kết phần tử cuối cùng với phần tử mới
  return head; // trả về head của danh sách
}
// duyệt và in danh sách liên kết
function printList(head) {
  let current = head;
  const values = [];
  while (current != null) {
    values.push(current.value); // thêm giá trị của phần tử vào mảng
    current = current.next; // di chuyển đến phần tử tiếp theo
  }
  console.log(values.join(" -> ")); // in các giá trị của phần tử, ngăn cách bằng " -> "
}
// chạy chương trình
let myLinkedList = null; // khởi tạo danh sách liên kết rỗng
let head = null; // danh sách liên kết chỉ giữ tham chiếu con trỏ đến phần tử đầu tiên
myLinkedList = insertEnd(myLinkedList, 10);
myLinkedList = insertEnd(myLinkedList, 20);
myLinkedList = insertAhead(myLinkedList, 5);
myLinkedList = insertAhead(myLinkedList, 1);
console.log("Danh sách liên kết sau khi thêm phần tử:");
printList(myLinkedList); 

// tìm kiếm phần tử trong danh sách liên kết
function search(head, value) {
    let current = head;
    let position = 0; // vị trí của phần tử trong danh sách
    while(current != null) {
        if(current.value === value) {
            return position; // nếu tìm thấy phần tử, trả về vị trí của nó
        }
        current = current.next; // di chuyển đến phần tử tiếp theo
        position++;
    }
    return -1; // nếu không tìm thấy phần tử, trả về -1
} 
let searchResult = search(myLinkedList, 20);
if(searchResult !== -1) {
    console.log(`Phần tử 20 được tìm thấy tại vị trí ${searchResult} trong danh sách liên kết.`);
} else {    console.log("Phần tử 20 không được tìm thấy trong danh sách liên kết.");
}
