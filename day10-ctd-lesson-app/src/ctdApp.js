import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CtdNavBar from "./components/CtdNavBar";
import CtdHome from "./pages/CtdHome";
import CtdStudentInfo from "./pages/CtdStudentInfo";
import CtdStudentList from "./pages/CtdStudentList";

export default function CtdApp() {
  return (
    <div className="container border mt-2">
      <h1>React Hook + React Router - Day10</h1>
      <BrowserRouter>
        <CtdNavBar />
        <Routes>
          <Route path="/" element={<CtdHome />} />
          <Route path="/student-info" element={<CtdStudentInfo />} />
          <Route path="/student-list" element={<CtdStudentList />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
