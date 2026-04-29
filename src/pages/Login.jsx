import { useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, db } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import "./Auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  /* ================= ROLE ROUTING ================= */
  const redirectByRole = (role) => {
    switch (role) {
      case "admin":
        navigate("/admin-dashboard");
        break;
      case "امين خدمة ثانوي بنين":
        navigate("/AminBoys");
        break;
      case "امين خدمة ثانوي بنات":
        navigate("/AminGirls");
        break;
      case "اسرة اولى ثانوي بنين":
        navigate("/FirstBoys");
        break;
      case "اسرة تانية ثانوي بنين":
        navigate("/SecondBoys");
        break;
      case "اسرة تالتة ثانوي بنين":
        navigate("/ThirdBoys");
        break;
      case "اسرة اولى ثانوي بنات":
        navigate("/FirstGirls");
        break;
      case "اسرة تانية ثانوي بنات":
        navigate("/SecondGirls");
        break;
      case "اسرة تالتة ثانوي بنات":
        navigate("/ThirdGirls");
        break;
      default:
        navigate("/");
    }
  };

  /* ================= CHECK IF USER ALREADY LOGGED IN ================= */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
          try {
            // Get user role from Firestore
            const userRef = doc(db, "users", firebaseUser.uid);
            const userSnap = await getDoc(userRef);

            if (userSnap.exists()) {
              redirectByRole(userSnap.data().role);
            }
          } catch (err) {
            console.error("Error fetching user data:", err);
          }
        }
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  /* ================= EMAIL / PASSWORD LOGIN ================= */
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const userRef = doc(db, "users", userCredential.user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        alert("المستخدم غير موجود في قاعدة البيانات");
        return;
      }

      // Save user to localStorage
      const userData = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        ...userSnap.data(),
      };
      localStorage.setItem("user", JSON.stringify(userData));

      redirectByRole(userSnap.data().role);
    } catch (err) {
      console.error(err);
      alert("الإيميل أو كلمة المرور غير صحيحة");
    }
  };

  /* ================= GOOGLE LOGIN ================= */
  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      // أول مرة Google user يدخل
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          username: user.displayName || "Google User",
          email: user.email,
          role: "user", // role افتراضي
          createdAt: serverTimestamp(),
        });
      }

      const finalSnap = await getDoc(userRef);

      // Save user to localStorage
      const userData = {
        uid: user.uid,
        email: user.email,
        ...finalSnap.data(),
      };
      localStorage.setItem("user", JSON.stringify(userData));

      redirectByRole(finalSnap.data().role);
    } catch (error) {
      console.error(error);
      alert("فشل تسجيل الدخول باستخدام Google");
    }
  };

  return (
    <div className="auth-container">
      <h2>تسجيل الدخول</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="البريد الإلكتروني"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div style={{ marginBottom: "15px" }}>
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
            id="showPassword"
          />
          <label htmlFor="showPassword" style={{ marginLeft: "8px" }}>
            إظهار كلمة المرور
          </label>
        </div>

        <button type="submit">دخول</button>
      </form>

      <button
        type="button"
        onClick={handleGoogleLogin}
        style={{ marginTop: "10px", width: "100%" }}
      >
        Sign in with Google
      </button>

      <p>
        ليس لديك حساب؟ <Link to="/register">إنشاء حساب</Link>
      </p>
    </div>
  );
}

export default Login;
