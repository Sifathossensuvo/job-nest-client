import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import AuthContext from "../../context/AuthContext";
import axios from "axios";


const Login = () => {
  const { loginUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const form = e.target;

    const email = form.email.value.trim();
    const password = form.password.value;

    try {
      setLoading(true);

      await loginUser(email, password);

      await Swal.fire({
        icon: "success",
        title: "Welcome Back!",
        text: "You have successfully signed in.",
        timer: 1500,
        showConfirmButton: false,
      });

const user = {email: email}
axios.post('http://localhost:5000/jwt', user, {withCredentials: true})
.then(res =>{
  console.log(res.data)
})

      navigate("/");


    } catch (error) {
      console.error("Login Error:", error);

      let message = "Something went wrong. Please try again.";

      switch (error.code) {
        case "auth/invalid-credential":
          message = "Email or password is incorrect.";
          break;

        case "auth/user-not-found":
          message = "No account found with this email.";
          break;

        case "auth/wrong-password":
          message = "Incorrect password.";
          break;

        case "auth/invalid-email":
          message = "Please enter a valid email address.";
          break;

        case "auth/too-many-requests":
          message =
            "Too many failed attempts. Please try again later.";
          break;

        case "auth/network-request-failed":
          message =
            "Network error. Please check your internet connection.";
          break;

        default:
          message =
            error.message || "Login failed. Please try again.";
      }

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        <h1 className="text-3xl font-black text-gray-900">
          Welcome Back 
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Sign in to continue to JobNest.
        </p>

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >

          {/* Email */}

          <div>
            <label className="mb-2 block text-sm font-bold">
              Email Address
            </label>

            <input
              name="email"
              type="email"
              required
              disabled={loading}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          {/* Password */}

          <div>
            <label className="mb-2 block text-sm font-bold">
              Password
            </label>

            <input
              name="password"
              type="password"
              required
              disabled={loading}
              placeholder="••••••••"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          {/* Button */}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-bold text-indigo-600"
          >
            Create Account
          </Link>
        </p>

      </div>

    </div>
  );
};

export default Login;