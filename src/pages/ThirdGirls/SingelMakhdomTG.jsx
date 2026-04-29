import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./SinglePageTG.css";
import { db } from "../../firebase";
import { doc, getDoc, deleteDoc } from "firebase/firestore";
import { assets } from "../../assets/assets";

const SingleMakhdomTG = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      const docRef = doc(db, "makhdomgirls3", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setStudent(docSnap.data());
      } else {
        setStudent(null);
      }
      setLoading(false);
    };
    fetchStudent();
  }, [id]);

  if (loading) return <p>جارٍ التحميل...</p>;

  if (!student) {
    return (
      <div className="single-container">
        <h2>البيانات غير موجودة</h2>
        <button
          onClick={() => navigate("/list-makhdom-girls3")}
          className="back-btn"
        >
          العودة إلى القائمة
        </button>
      </div>
    );
  }

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "هل أنت متأكد أنك تريد حذف هذا المخدوم؟",
    );
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "makhdomgirls3", id));
      alert("تم الحذف بنجاح");
      navigate("/list-makhdom-girls3");
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div className="single-container">
      <div className="single-card">
        <img
          src={student.image || assets.home}
          alt={student.name}
          className="student-img"
        />
        <div className="student-info">
          <h1 className="student-name">{student.name}</h1>
          <p>
            <span> الهاتف:</span> {student.phone}
            <a
              href={`tel:${student.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-icon"
            >
              📞
            </a>
            <a
              href={`https://wa.me/20${student.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-icon"
            >
              💬
            </a>
          </p>
          <p>
            <span> العنوان:</span> {student.address || "-"}
          </p>
          <p>
            <span> تاريخ الميلاد:</span> {student.dateOfBirth || "-"}
          </p>

          <p>
            <span> ملاحظات:</span> {student.notes || "لا توجد ملاحظات"}
          </p>

          <div className="single-actions">
            <button
              onClick={() => navigate(`/edit-makhdom-girls3/${id}`)}
              className="edit-btn"
            >
              ✏️ تعديل
            </button>
            <button onClick={handleDelete} className="delete-btn">
              🗑️ حذف
            </button>
          </div>

          <button
            className="back-btn"
            onClick={() => navigate("/list-makhdom-girls3")}
          >
            ⬅ العودة إلى القائمة
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleMakhdomTG;
