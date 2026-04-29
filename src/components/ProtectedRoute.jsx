import { Navigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";

export default function ProtectedRoute({ children }) {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      if (auth.currentUser) {
        const docSnap = await getDoc(doc(db, "users", auth.currentUser.uid));
        if (docSnap.exists()) setUserRole(docSnap.data().role);
      }
      setLoading(false);
    };
    fetchRole();
  }, []);

  if (loading) return <div>جار التحميل...</div>;
  if (!auth.currentUser) return <Navigate to="/login" />;

  return children;
}
