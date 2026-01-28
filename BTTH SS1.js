let bookName = "Lập trình web với JS"
let author = "Nguyễn Văn A"
let publish = 2022;
let price = 100000;
let quantity = 100;
bookName.trim();
bookName.toUpperCase();
console.log("Chuỗi sau khi loại bỏ khoảng trắng và chuyển thành chữ in hoa :" , bookName.trim().toUpperCase());
console.log("Tên tác giả sau khi chuyển thành chữ in hoa :" , author.toUpperCase());
console.log("3 ký tự đầu của tển tác giả" , author.slice(0,3));
console.log("Năm cuất bản " , publish);
console.log("Số ngẫu nhiên từ 1 đến 1000" , Math.ceil(Math.random()*1000));
let bookcode = `${author.slice(0,3)}${publish}-${Math.ceil(Math.random()*1000)}`
console.log("Mã sách", bookcode);
console.log("Thời gian hiện tại" , new Date());
let year = new Date().getFullYear();
let month = new Date().getMonth();
let day = new Date().getDate();
let hours = new Date().getHours();
let minutes = new Date().getMinutes();
let second = new Date().getSeconds();
console.log("Năm hiện tại ", year);
console.log("Tháng hiện tại", month + 1);
let bookAge = year - publish;
console.log("Tuổi của sách: " , bookAge);
let totalPrice = price * quantity;
console.log("Tổng giá trị của kho sách: " , totalPrice);
console.log(`
    --- PHIẾU NHẬP KHO ---

Mã sách: ${bookcode}

Tên sách: ${bookName}

Tác giả: ${author}

Năm xuất bản: ${publish} 

Tuổi sách: ${bookAge} năm

Tổng giá trị: ${totalPrice} VNĐ

Ngăn kệ gợi ý:${Math.ceil(Math.random()*10)}
`);












