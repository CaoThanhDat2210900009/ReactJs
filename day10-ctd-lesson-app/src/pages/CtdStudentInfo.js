import React from "react";

export default function CtdStudentInfo() {
  const student = {
    masv: "CT0101",
    hoten: "Nguyễn Văn A",
    lop: "CNTT1",
    ngaysinh: "2003-10-15",
    dienthoai: "0912345678",
    email: "vana@example.com"
  };

  return (
    <div>
      <h2>Thông tin sinh viên</h2>
      <ul>
        <li><b>Mã sinh viên:</b> {student.masv}</li>
        <li><b>Họ và tên:</b> {student.hoten}</li>
        <li><b>Lớp:</b> {student.lop}</li>
        <li><b>Ngày sinh:</b> {student.ngaysinh}</li>
        <li><b>Điện thoại:</b> {student.dienthoai}</li>
        <li><b>Email:</b> {student.email}</li>
      </ul>
    </div>
  );
}
