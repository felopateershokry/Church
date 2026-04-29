import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export const logout = async (navigate) => {
  try {
    await signOut(auth);
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  } catch (error) {
    console.error("Logout failed:", error);
  }
};
