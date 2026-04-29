import React from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء تسجيل الخروج");
    }
  };

  const dashboardButtons = [
    { label: "أسرة أولى ثانوي بنين", path: "/FirstBoys" },
    { label: "أسرة تانية ثانوي بنين", path: "/SecondBoys" },
    { label: "أسرة تالتة ثانوي بنين", path: "/ThirdBoys" },
    { label: "أسرة أولى ثانوي بنات", path: "/FirstGirls" },
    { label: "أسرة تانية ثانوي بنات", path: "/SecondGirls" },
    { label: "أسرة تالتة ثانوي بنات", path: "/ThirdGirls" },
  ];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>لوحة تحكم الأدمن</h1>
        <button className="logout-btn" onClick={handleLogout}>
          تسجيل الخروج
        </button>
      </div>

      <div className="buttons-grid">
        {dashboardButtons.map((btn, index) => (
          <button key={index} onClick={() => navigate(btn.path)}>
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
