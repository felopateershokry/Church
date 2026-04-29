import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CourseCardTG.css";
import { db } from "../../firebase";
import { deleteDoc, doc } from "firebase/firestore";
import { assets } from "../../assets/assets";

const Card5odamTG = ({ course }) => {
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault(); // Prevent navigating to single page when clicking delete
    const confirmDelete = window.confirm(
      "هل أنت متأكد أنك تريد حذف هذا الخادم؟",
    );
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "khodamgirls3", course.id));
      alert("تم الحذف بنجاح");
      navigate(0); // Refresh page
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleEdit = (e) => {
    e.preventDefault(); // Prevent navigating to single page when clicking edit
    navigate(`/edit-khodam-girls3/${course.id}`);
  };

  return (
    <div className="course-card-wrapper">
      <Link
        to={`/single-khodam-girls3/${course.id}`}
        onClick={() => scrollTo(0, 0)}
        className="course-card"
      >
        <img
          src={course.image || course.imagePreview || assets.home}
          alt={course.name}
        />
        <div className="card-body">
          <h3>{course.name}</h3>
          <p className="amin">{course.notes ? course.notes : ""}</p>
        </div>
      </Link>

      {/* <div className="card-actions">
        <button onClick={handleEdit} className="edit-btn">
          ✏️ تعديل
        </button>
        <button onClick={handleDelete} className="delete-btn">
          🗑️ حذف
        </button>
      </div> */}
    </div>
  );
};

export default Card5odamTG;
