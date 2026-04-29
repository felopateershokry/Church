import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./listPageTG.css";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import Card5odamTG from "./Card5odamTG";

function List5odamTG() {
  const navigate = useNavigate();
  const { input } = useParams();

  const [allCourses, setAllCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);

  // Fetch all khodam from Firebase
  useEffect(() => {
    const fetchKhodam = async () => {
      const snapshot = await getDocs(collection(db, "khodamgirls3"));
      const data = snapshot.docs.map((doc) => ({
        id: doc.id, // use Firestore document ID
        ...doc.data(),
      }));
      setAllCourses(data);
    };
    fetchKhodam();
  }, []);

  // Filter courses by input
  useEffect(() => {
    if (allCourses.length > 0) {
      const tempCourses = allCourses.slice();
      if (input) {
        setFilteredCourses(
          tempCourses.filter((item) =>
            item.name.toLowerCase().includes(input.toLowerCase()),
          ),
        );
      } else {
        setFilteredCourses(tempCourses);
      }
    }
  }, [allCourses, input]);

  return (
    <div className="course-list-container">
      <div className="course-list-header">
        <div>
          <h1 className="course-list-title">الخدام</h1>
          <div className="course-list-header-content">
            <p className="course-list-breadcrumb">
              <span className="breadcrumb-home">الرئيسية</span> /{" "}
              <span>الخدام</span>
            </p>
            <button
              onClick={() => navigate("/add-khodam-girls3")}
              className="add-button"
            >
              اضافة خادم +{" "}
            </button>
          </div>
        </div>
      </div>

      <div className="course-list-grid">
        {filteredCourses.map((course) => (
          <Card5odamTG key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

export default List5odamTG;
