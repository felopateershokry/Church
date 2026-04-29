import React from "react";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import "../Home.css";
import { logout } from "../../context/Logout";

function Home() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
      alert("حدث خطأ أثناء تسجيل الخروج");
    }
  };

  return (
    <div className="home">
      {/* زر تسجيل الخروج فوق على اليسار */}
      <button className="logout-top-left" onClick={handleLogout}>
        تسجيل الخروج
      </button>

      <h1 className="title">اسرة البابا كيرلس السادس</h1>
      <h2 className="subtitle">اسرة اولى ثانوي</h2>

      <div className="home-image">
        <img src={assets.pope} alt="Home" />
      </div>

      <div className="btns">
        <Link to={"/list-khodam-boys1"}>
          <button className="home-button">الخدام</button>
        </Link>
        <Link to={"/list-makhdom-boys1"}>
          <button className="home-button">المخدومين</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
