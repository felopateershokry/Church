import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth, db } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import "./Auth.css";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("اسرة اولى ثانوي بنين"); // initially empty
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  /* ================= EMAIL / PASSWORD REGISTER ================= */
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!username.trim()) return alert("الرجاء إدخال اسم المستخدم");
    if (!role) return alert("الرجاء اختيار الأسرة");
    if (password.length < 6)
      return alert("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
    if (password !== confirmPassword)
      return alert("كلمتا المرور غير متطابقتين");

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName: username,
      });

      await setDoc(doc(db, "users", userCredential.user.uid), {
        username,
        email,
        role,
        createdAt: serverTimestamp(),
      });

      alert("تم إنشاء الحساب بنجاح!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  /* ================= GOOGLE SIGN UP ================= */
  const handleGoogleSignUp = async () => {
    if (!role) return alert("الرجاء اختيار الأسرة أولاً");

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      // لو المستخدم سجل قبل كده
      if (userSnap.exists()) {
        alert("هذا الحساب مسجل بالفعل، سيتم تحويلك لتسجيل الدخول");
        navigate("/login");
        return;
      }

      // إنشاء user جديد
      await setDoc(userRef, {
        username: user.displayName || "Google User",
        email: user.email,
        role, // الدور المختار من الصفحة
        createdAt: serverTimestamp(),
      });

      alert("تم إنشاء الحساب باستخدام Google بنجاح!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("فشل التسجيل باستخدام Google");
    }
  };

  return (
    <div className="auth-container">
      <h2>إنشاء حساب</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="اسم المستخدم"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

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

        <input
          type={showPassword ? "text" : "password"}
          placeholder="تأكيد كلمة المرور"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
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

        <div style={{ marginBottom: "15px" }} className="role-select">
          <label>اختر الأسرة:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            {/* <option value="" disabled>-- اختر الأسرة --</option> */}
            {/* <option value="امين خدمة ثانوي بنين">امين خدمة ثانوي بنين</option>
            <option value="امين خدمة ثانوي بنات">امين خدمة ثانوي بنات</option> */}
            <option value="اسرة اولى ثانوي بنين">اسرة اولى ثانوي بنين</option>
            <option value="اسرة تانية ثانوي بنين">اسرة تانية ثانوي بنين</option>
            <option value="اسرة تالتة ثانوي بنين">اسرة تالتة ثانوي بنين</option>
            <option value="اسرة اولى ثانوي بنات">اسرة اولى ثانوي بنات</option>
            <option value="اسرة تانية ثانوي بنات">اسرة تانية ثانوي بنات</option>
            <option value="اسرة تالتة ثانوي بنات">اسرة تالتة ثانوي بنات</option>
          </select>
        </div>

        <button type="submit">تسجيل</button>
      </form>

      <button
        type="button"
        onClick={handleGoogleSignUp}
        style={{ marginTop: "10px", width: "100%" }}
      >
        Sign up with Google
      </button>

      <p>
        لديك حساب؟ <Link to="/login">تسجيل الدخول</Link>
      </p>
    </div>
  );
}

export default Register;
