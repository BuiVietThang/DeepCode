import { helperQueue } from "./queue.js";
// bài tập demo xử lí request theo danh sách  hàng đợi
function handleRequest(requests, timeSlice) {
  //request là các yêu cầu
  //timeSlice là thời gian xử lí mỗi yêu cầu
  //有 nhiêu các request khác nhau xử lí hàng đợi queue
  // các thời gian xử lí khác nhau của mỗi request
  const queue = [...requests]; //lấy tất cả các request vào hàng đợi gửi đến server
  let currentTime = 0; // thời gian hiện tại
  console.log("Bắt đầu xử lý các yêu cầu...");

  while (!helperQueue.isEmpty(queue)) {
    const req = helperQueue.dequeue(queue); // lấy request đầu tiên trong hàng đợi
    const processingTime = Math.min(req.duration, timeSlice); // thời gian xử lí cho request hiện tại
    console.log(
      `Thời điểm ${currentTime}: Xử lý ${req.name} trong ${processingTime} đơn vị thời gian`
    );
    currentTime += processingTime;
    req.duration -= processingTime;
    if (req.duration > 0) {
      console.log(`Yêu cầu ${req.name} con ${req.duration} đơn vị thời gian.`);
      helperQueue.enqueue(queue, req); // nếu request chưa hoàn thành, đưa nó trở lại cuối
    } else {
      console.log(`Yêu cầu ${req.name} đã hoàn thành.`);
    }
    console.log(
      `Hàng đợi: ${queue.map((r) => r.name).join(", ") || "Trống"}\n`
    ); // in tên các request còn lại trong hàng đợi
  }
  console.log(
    `Tất cả các yêu cầu đã được xử lý xong sau ${currentTime} đơn vị thời gian`
  );
}
const request = [
  { name: "task a", duration: 5 },
  { name: "task b", duration: 3 },
  { name: "task c", duration: 4 },
];
handleRequest(request, 2);
