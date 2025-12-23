// Phạm vi để lấy ra các phần tử trong DOM
const inputElement = document.querySelector("#input-name");
const jobListElement = document.querySelector("#jobListElement");

let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

// Phạm vi khai báo các hàm
function handleSubmit(event) {
  // Ngăn chặn sự kiện load lại trang
  event.preventDefault();

  // Validate dữ liệu
  if (!inputElement.value) {
    alert("Tên công việc không được để trống.");
    return;
  }

  // Thiết kế đối tượng giành cho công việc
  const newJob = {
    id: Math.ceil(Math.random() * 100000000),
    name: inputElement.value,
    isCompleted: false,
  };

  // thêm phần tử vào trong mảng
  jobs.push(newJob);

  // Lưu trữ thông tin lên trên localStorage
  localStorage.setItem("jobs", JSON.stringify(jobs));

  // Clear giá tri trong input
  inputElement.value = "";

  // Render lại giao diện để cập nhật dữ liệu mới nhất
  renderData();
}

// Đọc dữ liệu
function renderData() {
  // Clear đi các giá trị trước đó khỏi DOM
  jobListElement.innerHTML = "";

  // Duyệt qua mảng công việc được lấy từ local
  jobs.forEach(function (job, index) {
    // Cứ mỗi lần duyệt qua từng phần tử, thì sẽ tạo từng phần tử (thẻ li)
    const li = document.createElement("li");

    // Gán nội dung cho từng thẻ li
    li.innerHTML = `
        <span>${job.name}</span>
        <button>Sửa</button>
        <button onclick="deteleJob(${job.id})">Xóa</button>
    `;

    // Gán từng thẻ li vào trong ul
    jobListElement.appendChild(li);
  });
}

// Hàm xóa công việc theo id
function deteleJob(id) {
  // Xác nhận xóa từ người dùng
  const isDelete = confirm("Bạn có chắc chắn muốn xóa công việc này không?");

  if (isDelete) {
    // Lọc ra các công việc có id khác với id cần xóa và gán lại cho mảng cũ
    jobs = jobs.filter(function (job, index) {
      return job.id != id; // Điều kiện trả về trong filer
    });

    // Cập nhật mảng mới lên localStorage
    localStorage.setItem("jobs", JSON.stringify(jobs));

    // Render lại giao diện
    renderData();
  }
}

// Gọi hàm hiển thị dữ liệu
renderData();
