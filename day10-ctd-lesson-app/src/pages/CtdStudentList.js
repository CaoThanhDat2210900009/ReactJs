import React, { useState } from "react";

export default function CtdStudentList() {
  const [students] = useState([
    {
      masv: "CT0101",
      hoten: "Nguyễn Văn A",
      tuoi: 21,
      ngaysinh: "2003-10-15",
      diachi: "Hà Nội",
      dienthoai: "0912345678",
      email: "vana@example.com"
    },
    {
      masv: "CT0102",
      hoten: "Trần Thị B",
      tuoi: 20,
      ngaysinh: "2004-02-20",
      diachi: "Hải Phòng",
      dienthoai: "0987654321",
      email: "thib@example.com"
    }
  ]);

  return (
    <div>
      <h2>Danh sách sinh viên</h2>
      <table border="1" cellPadding="5" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Mã SV</th>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Điện thoại</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map((sv, index) => (
            <tr key={index}>
              <td>{sv.masv}</td>
              <td>{sv.hoten}</td>
              <td>{sv.tuoi}</td>
              <td>{sv.ngaysinh}</td>
              <td>{sv.diachi}</td>
              <td>{sv.dienthoai}</td>
              <td>{sv.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
