// tìm hiểu về object
let emptyObject = {}; // object rỗng
let emptyArray = []; // array rỗng
// kiểu dữ liệu của 2 ông vẫn là object
// đối tượng: thực thể ngoài đời sống tự nhiên - chỉ cần quan tâm:
// Hành động phương thức đối tượng là gì? function JS
// thuộc tính - trạng thái đối tượng là gì? biến JS

console.log(typeof emptyObject);
console.log(typeof emptyArray);

let st = {
  name: "John",
  age: 20,
  Address: "123 Main St",
  getName: function () {
    return this.name; // this ở đây là student
  },
  getAge() {
    return this.age;
  },
  dohomeWork() {
    console.log("Doing homework...");
  },
  getAdress: () => {
    return this.Address; // trong arrow functioin sẽ không dùng được this
  },
};
st.email = "ben@gmail.com"; // thêm thuộc tính mới cho đối tượng
st.gotoSchool = function () {
  // thêm phương thức mới cho đối tượng
  console.log("Going to school...");
};
console.log(st.name); // truy cập thuộc tính name
console.log(st.getName()); // gọi phương thức getName
st.dohomeWork(); // gọi phương thức dohomeWork
st.gotoSchool(); // gọi phương thức gotoSchool
// thực tế thì ta sẽ hay sử dụng array với object

let studentsList = [
  {
    id: 1,
    name: "Mot",
    age: 20,
    Address: "123 Main St",
    Money: 1000,
  },
  {
    id: 2,
    name: "Hai",
    age: 22,
    Address: "456 Elm St",
    Money: 2000,
  },
  {
    id: 3,
    name: "Ba",
    age: 25,
    Address: "789 Oak Ave",
    Money: 3000,
  },
  {
    id: 4,
    name: "Bon",
    age: 23,
    Address: "321 Pine Rd",
    Money: 4000,
  },
];
// lọc ra tất cả sinh viên trên 21 tuổi và in thông tin ra dung filter và map
// cách 1
// let studentsOver21 = studentsList
//   .filter((student) => student.age > 21)
//   .map((student) => {
//     return `Name: ${student.name}, Age: ${student.age}, Address: ${student.Address}`;
//   });
// console.log(studentsOver21);
// cách 2
const dta = studentsList
  .filter((item) => item.age > 21)
  .map(
    (val) => `
            <tr>
              <td>${val.id}</td>
              <td>${val.name}</td>
              <td>${val.age}</td> 
              <td>${val.Address}</td>
              <td>${val.Money}</td>
            </tr>
           `
  );
console.log(dta);
// tìm ra sinh viên có số tiền nhiều nhất
let richestStudent = studentsList.reduce((richest, student) => {
  return student.Money > richest.Money ? student : richest;
}, studentsList[0]);
console.log(richestStudent);

// lọc ra các sinh viên có họ tên bắt đầu bằng chữ "H" ứng dụng bằng startWith
let studentsWithH = studentsList.filter((student) =>
  student.name.startsWith("H")
);
console.log(studentsWithH);
// tìm ra sinh viên < 25 tuôi và có số tiền > 2000 quê ở "123 Main St"    sử dụng filter và map
let filteredStudents = studentsList
  .filter(
    (student) =>
      student.age < 25 &&
      student.Money > 2000 &&
      student.Address === "123 Main St"
  )
  .map((student) => {
    return `Name: ${student.name}, Age: ${student.age}, Address: ${student.Address}, Money: ${student.Money}`;
  });
console.log(filteredStudents);
