// Cú pháp khai báo mảng
// Quy tắc đặt tên mảng: list + Tên_đối_tượng(listProduct, listUser) hoặc thêm hậu tố(s,es)
// Hoặc thêm hậu tố (s,es) (users, products , numbers, branches)
const numbers = [1, 2, 3, 4, 5, 6];
console.log("Numbers", numbers);

// Cách lấy độ dài của mảng
console.log("Độ dài của mảng", numbers.length);

// Cách truy xuất vào phần tử trong mảng
console.log("Phần tử nằm ở vị trí số 2: ", numbers[2]);

// Duyệt mảng 
let toltal = 0;
for (let i = 0; i < numbers.length-1; i++) {
    console.log("numbers= ", numbers[i]);
    toltal += numbers[i];
}
console.log("total = ", toltal);

const str = "Nguyễn Văn Nam An Khánh";
// Chuyển đổi từ mảng thanh chuỗi
const strConvertToArray = str.split(" ");
console.log("strConvertToArray: ", strConvertToArray);
console.log("Tên trong chuỗi họ và tên: ", strConvertToArray[strConvertToArray.length - 1],);

// Chuyển đổi từ chuỗi thành mảng
const paragraphes = ["Xin", "Chào", "Các", "Bạn"];
const strConvertToString = paragraphes.join(" ");
console.log("strConvertToString: ", strConvertToString);

const fruits = ["Cam", "Xoài", "Bưởi", "Mận"];

// Các thao tác cơ bản trong mảng (CRUD)
// 1.C - Create (Thêm phần tử vào mảng)
   // 1.1. Thêm phần tử vàng cuối mảng
   fruits.push("Đào", "Chuối", "Dưa hấu");
   console.log("Mảng fruits sau khi push: ", fruits);
   // 1.2. Thêm phần tử vào đầu mảng
   fruits.unshift("Cà chua");
   console.log("Mảng fruits sau khi unshift: ", fruits);
   // 1.3. Thêm phần tử vào vị trí bất kì
   fruits.splice(1, 0, "Sầu riêng");
   console.log("Mảng fruits sau khi thêm vào vị trí bất kì", fruits);

// 2. R - Read (Đọc hoặc duyệt mảng)
   for (let i = 0; i < fruits.length; i++) {
    console.log("numbers= ", fruits[i]);
}
// 3. Cập nhật phần tử trong mảng (U - Update)
fruits[1] = "Mít thái";
console.log("Mảng fruits sau khi cập nhật: ", fruits);

// 4. D - Delete (Xóa phần tử trong mảng)
   // 4.1. Xóa phần tử cuối mảng
   const elementDelatedEnd = fruits.pop();
   console.log("Mảng sau khi pop: ", fruits);
   console.log("Phần tử vừa bị xóa ở cuối mảng: ", elementDelatedEnd);
   // 4.2. Xóa phần tử đầu mảng
   const elementDelatedStart = fruits.shift();
   console.log("Mảng sau khi pop: ", fruits);
   console.log("Phần tử vừa bị xóa ở đầu mảng: ", elementDelatedStart);
   // 4.3. Xóa phần tử ở vị trí cụ thể
   const resultDeletedPosition = fruits.splice(3, 1);
   console.log("Mảng sau khi xóa ở vị trí cụ thể: ", fruits);
   
// 5. Sắp xếp
fruits.sort();
console.log("Mảng sau khi được sắp xếp: ", fruits);

// 6. Tìm kiếm
console.log("Vị trí của mận trong mảng: ", fruits.indexOf("Mận"));

// Cho hai mảng fistNumbers và secondNumbers, hãy nối hai mảng lại với nhâu để tạo mảng mới
// 1 mảng mới
let firstNumbers = [1,2,3,4,5];
console.log("Mảng firstNumber là: ", firstNumbers);
let secondNumbers = [6,7,8,9,10];
console.log("Mảng secondNumber là: ",secondNumbers);
let newArray = firstNumbers.concat(secondNumbers);
console.log("Mảng sau khi nối: ", newArray);


// Cắt các phần tử trong mảng để trả về 1 mảng mới bắt đầu từ vị trí 0 đến 5

const numbersDemo = [1,2,3,4,5,6,7,8,9,10];
let page = 1;
let limit = 5;

let start = limit * (page-1);
let end = limit * page

let numbersSlices = numbersDemo.slice(start, end);
console.log(numbersSlices);
