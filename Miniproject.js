let students = [];
let choice;

function createStudent() {
  let id;
  let isExist;

  do {
    id = prompt("Nhập id:");
    isExist = 0;

    for (let i = 0; i < students.length; i++) {
      if (students[i].id === id) {
        isExist = 1;
      }
    }

    if (isExist === 1) {
      alert("Id trùng, nhập lại");
    }
  } while (isExist === 1);

  let name = prompt("Nhập tên:");
  let age = +prompt("Nhập tuổi:");
  let gpa = +prompt("Nhập GPA:");

  let status;
  do {
    status = prompt("Nhập status (active/inactive)");
    if (status !== "active" && status !== "inactive") {
      alert("Sai, nhập lại");
    }
  } while (status !== "active" && status !== "inactive");

  students[students.length] = {
    id: id,
    name: name,
    age: age,
    gpa: gpa,
    status: status,
  };

  alert("Đã thêm");
}
function showStudents() {
  if (students.length === 0) {
    alert("Danh sách rỗng");
    return;
  }

  let str = "";
  for (let i = 0; i < students.length; i++) {
    str +=
      i +
      1 +
      ". " +
      students[i].id +
      " - " +
      students[i].name +
      " - " +
      students[i].age +
      " - GPA: " +
      students[i].gpa +
      " - " +
      students[i].status +
      "\n";
  }

  alert(str);
}

function filterGPA() {
  let str = "";

  for (let i = 0; i < students.length; i++) {
    if (students[i].gpa > 8) {
      str += students[i].name + " - " + students[i].gpa + "\n";
    }
  }

  alert(str === "" ? "Không có" : str);
}

function updateStudent() {
  let id = prompt("Nhập id cần sửa:");
  let found = -1;

  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      found = i;
      break;
    }
  }

  if (found === -1) {
    alert("Không tìm thấy");
  } else {
    students[found].name = prompt("Tên mới:");
    students[found].gpa = +prompt("GPA mới:");

    let status;
    do {
      status = prompt("Nhập status (active/inactive)");
      if (status !== "active" && status !== "inactive") {
        alert("Sai, nhập lại");
      }
    } while (status !== "active" && status !== "inactive");

    students[found].status = status;

    alert("Đã sửa");
  }
}

function deleteStudent() {
  let id = prompt("Nhập id cần xóa:");
  let found = -1;

  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      found = i;
      break;
    }
  }

  if (found === -1) {
    alert("Không tìm thấy");
  } else {
    students.splice(found, 1);
    alert("Đã xóa");
  }
}

function checkData() {
  let count = 0;
  let active = 0;

  for (let i = 0; i < students.length; i++) {
    if (students[i].age < 18) count++;
    if (students[i].status === "active") active++;
  }

  alert(count > 0 ? "Có SV < 18" : "Không có SV < 18");

  if (students.length > 0 && active === students.length) {
    alert("Tất cả active");
  } else {
    alert("Không phải tất cả active");
  }
}

function avgGPA() {
  if (students.length === 0) {
    alert("Không có dữ liệu");
    return;
  }

  let sum = 0;
  for (let i = 0; i < students.length; i++) {
    sum += students[i].gpa;
  }

  alert("GPA TB: " + (sum / students.length).toFixed(2));
}

function normalizeName() {
  let newArr = [];

  for (let i = 0; i < students.length; i++) {
    newArr[newArr.length] = {
      id: students[i].id,
      name: students[i].name.toUpperCase(),
      age: students[i].age,
      gpa: students[i].gpa,
      status: students[i].status,
    };
  }

  console.log(newArr);
  alert("Da in thanh cong xem o console");
}

do {
  choice = +prompt(
    "1. Thêm\n" +
      "2. Hiển thị\n" +
      "3. Lọc GPA > 8\n" +
      "4. Cập nhật\n" +
      "5. Xóa\n" +
      "6. Kiểm tra\n" +
      "7. GPA TB\n" +
      "8. In hoa tên\n" +
      "0. Thoát",
  );

  switch (choice) {
    case 1:
      createStudent();
      break;
    case 2:
      showStudents();
      break;
    case 3:
      filterGPA();
      break;
    case 4:
      updateStudent();
      break;
    case 5:
      deleteStudent();
      break;
    case 6:
      checkData();
      break;
    case 7:
      avgGPA();
      break;
    case 8:
      normalizeName();
      break;
    case 0:
      alert("Thoát");
      break;
    default:
      alert("Sai lựa chọn");
  }
} while (choice !== 0);
