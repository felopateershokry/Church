import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./listPageFG.css";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
//import MakhdomCard from "../components/CardMakhdom";
import MakhdomCardFG from "./CardMakhdomFG.jsx";

function ListMakhdomFG() {
  const navigate = useNavigate();
  const { input } = useParams();

  const [allStudents, setAllStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      const snapshot = await getDocs(collection(db, "makhdomgirls1"));
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAllStudents(data);
    };
    fetchStudents();
  }, []);

  useEffect(() => {
    if (allStudents.length > 0) {
      const temp = allStudents.slice();
      if (input) {
        setFilteredStudents(
          temp.filter((item) =>
            item.name.toLowerCase().includes(input.toLowerCase())
          )
        );
      } else {
        setFilteredStudents(temp);
      }
    }
  }, [allStudents, input]);

  return (
    <div className="course-list-container">
      <div className="course-list-header">
        <div>
          <h1 className="course-list-title">المخدومين</h1>
          <div className="course-list-header-content">
            <p className="course-list-breadcrumb">
              <span className="breadcrumb-home" >
                الرئيسية
              </span>{" "}
              / <span>المخدومين</span>
            </p>
            <button
              onClick={() => navigate("/add-makhdom-girls1")}
              className="add-button"
            >
              اضافة مخدوم +{" "}
            </button>
          </div>
        </div>
      </div>
      <div className="course-list-grid">
        {filteredStudents.map((student) => (
          <MakhdomCardFG key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

export default ListMakhdomFG;
