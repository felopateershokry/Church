import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CourseCardTB.css";
import { db } from "../../firebase";
import { deleteDoc, doc } from "firebase/firestore";
import { assets } from "../../assets/assets";

const MakhdomCardTB = ({ student }) => {
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault();
    const confirmDelete = window.confirm(
      "هل أنت متأكد أنك تريد حذف هذا المخدوم؟"
    );
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "makhdomboys3", student.id));
      alert("تم الحذف بنجاح");
      navigate(0); // refresh page
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleEdit = (e) => {
    e.preventDefault();
    navigate(`/edit-makhdom-boys3/${student.id}`);
  };

  return (
    <div className="course-card-wrapper">
      <Link
        to={`/single-makhdom-boys3/${student.id}`}
        onClick={() => scrollTo(0, 0)}
        className="course-card"
      >
        <img src={student.image || assets.abona} alt={student.name} />
        <div className="card-body">
          <h3>{student.name}</h3>
          {/* <p className="amin">{student.address ? student.address : ""}</p> */}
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

export default MakhdomCardTB;
