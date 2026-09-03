import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import auth from "../firebase/firebase.init";



const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // Register
  // =========================

  const createUser = async (email, password, name) => {
    const result =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    await updateProfile(result.user, {
      displayName: name,
    });

    await sendEmailVerification(result.user);

    setUser({
      ...result.user,
      displayName: name,
    });

    return result.user;
  };

  // =========================
  // Login
  // =========================

  const loginUser = async (email, password) => {
    const result =
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

    setUser(result.user);

    return result.user;
  };

  // =========================
  // Logout
  // =========================

  const logoutUser = async () => {
    await signOut(auth);
    setUser(null);
  };

  // =========================
  // Auth State
  // =========================

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    createUser,
    loginUser,
    logoutUser,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;