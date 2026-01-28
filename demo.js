console.log("hello world")
//khai báo biến: var ,let , const
var userName = "Nguyễn Văn A"
console.log("username trước khi khai báo lại = " , userName);

//khai báo lại giá trị
var userName = "Lê Văn B"
console.log("username sau khi khai báo lại = ",userName);

//gán lại giá trị
userName = "Nguyễn Văn C"
console.log("username sau khi gán lại giá trị  = " , userName);

//phạm vi toàn cục

//hoisting (sử dụng biến trước khi khai báo)
age = 10;
console.log("age:" , age);
var age = 30;
// nhược điểm : code khó bảo trì, khó kiểm soát biến và khó phát hiện lỗi
//từ 2015 js phát hành phiên bản es6 (thêm 2 từ khóa khai báo là let và const)

// let không thể khai báo lại
// let có thể gán lại giá trị
// phạm vi của let là block (phạm vi trong 1 dấu ngoặc nhọn {} )

// const không thể khai báo lại
// const không thể gán lại giá trị
// phạm vi của const là block tương tự let

//các kiểu dữ liệu cơ bản
//1.kiểu số
const firstNumber = 10;
const secondNumber = 20.11;

console.log("firstNumber = ", firstNumber);
console.log("secondNumber = ", secondNumber);
console.log("Kiểu dữ liệu của biến firstNumber : " , typeof firstNumber );

//2.kiểu chuỗi
const email = "phdat369@gmail.com"
const address = "Thanh Xuân , Hà Nội"

//2.1-Thao tác nỗi chuỗi
console.log("Email = " + email + " - " + "Address = " + address);

//3.kiểu boolean (true/false)

//4.kiểu undefined
let gender;
console.log("gender = " , gender);

//5.kiểu null : khi khái báo 1 biến mà ta chưa muốn hoặc không xác định trước được 
// giá trị của biến đó thì mặc định có thể gán là null
const user = null;

//6.kiểu NaN
console.log("Kiểu dữ liệu của NaN: " ,typeof NaN);

//chuyển đổi dữ liệu
const mathScore = 10;
const historyScore = "8";
//1.chuyển đổi 1 chuỗi số thành 1 số
console.log(Number(historyScore));
console.log(parseInt(historyScore));
console.log(+historyScore);
//2.Chuyển đổi từ 1 số săng 1 chuỗi
console.log(mathScore.toString());
//3.chuyển đổi boolean
console.log(Boolean(1)); //true
console.log(Boolean(0)); //false
console.log(Boolean("")); //false
console.log(Boolean(false)); //false
console.log(Boolean(null)); //false
console.log(Boolean(undefined)); //false
console.log(Boolean(NaN)); //false

// cơ chế nhập trong js
const myName = prompt("Nhập tên của bạn"); // kiểu dữ liệu string hoặc null
// cơ chế xuất trong js

//cơ chế lựa chọn












