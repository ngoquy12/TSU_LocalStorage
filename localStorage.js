// Lấy ra phần tử h1
const listNumberElement = document.querySelector("#list-number");

// Láy dữ liệu từ localStorage và hiển thị ra hgoaif giao diện
const listNumber = JSON.parse(localStorage.getItem("list-number"));
listNumberElement.textContent = JSON.stringify(listNumber);

function handleRandom() {
  // Push phần tử vào trong mảng
  listNumber.push(Math.ceil(Math.random() * 10));

  // Lưu mảng lên trên local sau khi đã push vào
  localStorage.setItem("list-number", JSON.stringify(listNumber));

  // Gán lại nội dung cho thẻ h1
  // Cách chuyển đổi kiểu dữ liệu trong JS thành 1 chuỗi
  listNumberElement.textContent = JSON.stringify(listNumber);
}

// Các thao tác cơ bản với localStorage
// 1. Thao tác ghi
localStorage.setItem("userName", "Nguyễn Văn A");
localStorage.setItem("age", 20);

const users = [
  {
    id: 1,
    name: "Nam Anh",
  },
  {
    id: 2,
    name: "Nam An",
  },
];

localStorage.setItem("users", JSON.stringify(users));

const user = {
  id: 1,
  name: "Nguyễn Văn A",
};

const newUser = {
  id: 1,
  name: "Nguyễn Văn B",
};

localStorage.setItem("user", JSON.stringify(user));

// Cập nhật dữ liệu
localStorage.setItem("user", JSON.stringify(newUser));

// Thao tác đọc dữ liệu
const listUser = localStorage.getItem("users");

// Chuyển đổi kiểu JSON (chuỗi) thành kiểu của JS
console.log("listUser: ", JSON.parse(listUser));

// Thao tác xóa dữ liệu
localStorage.removeItem("age");
localStorage.removeItem("user");

// Thao tác xóa hết tất cả dữ liệu trên localStorage
// localStorage.clear();
