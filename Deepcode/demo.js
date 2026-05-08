// import { test, PI } from "./Deepcode/learn/unit04.js";
// import Hello from "./Deepcode/learn/unit04.js";

// Hello();
// test();
// console.log(PI);
// setTimeout là một hàm bất đồng bộ và sẽ chạy sau khi tất cả các hàm đồng bộ đã chạy xong
function test01() {
  console.log("test01");
}
function test02(cb) {
  if (typeof cb !== "function") {
    return;
  }
  setTimeout(() => {
    console.log("test02");
    cb(); // sau khi test02 chạy xong thì sẽ gọi lại hàm test03
  }, 1000);
}
function test03() {
  console.log("kết thức chương trình");
}

test01();
test02(test03);

// xử lí tác vụ bất đồng bộ bằng Promise
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("thành công");
  }, 1000);
});
// lấy kểt quả từ Promise bằng then
// .then là lấy kết quả từ resole
// .catch là lấy kết quả từ reject
promise
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error(error);
  });

// dùng then khi có reject và catch khi có resolve

// sử dung async/await để xử lí tác vụ bất đồng bộ
async function testAsync() {
  try {
    const data = await promise; // đợi cho đến khi Promise hoàn thành và trả về kết quả
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
testAsync();
