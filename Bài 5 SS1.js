let nameBook = prompt("Nhập tên sách : ");
let publish = prompt("Nhập năm xuất bản : ");
let presentYear = new Date().getFullYear();
let ageBook = presentYear - Number(publish);
console.log(`Sách: ${nameBook}`);
console.log(`Năm xuất bản: ${publish}`);
console.log(`Tuổi của sách: ${ageBook} năm `);


