import React from "react";
import { Link } from "react-router-dom";

export default function CtdNavBar() {
  return (
    <nav style={{ marginBottom: "20px" }}>
      <Link to="/" style={{ margin: "0 10px" }}>Trang chủ</Link>
      <Link to="/student-info" style={{ margin: "0 10px" }}>Thông tin sinh viên</Link>
      <Link to="/student-list" style={{ margin: "0 10px" }}>Danh sách sinh viên</Link>
    </nav>
  );
}
