import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  BriefcaseBusiness,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import Swal from "sweetalert2";
import AuthContext from "../../context/AuthContext";


const Register = () => {
  const { createUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  // ==========================================
  // Register
  // ==========================================

  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    // ==========================================
    // Name validation
    // ==========================================

    if (!name) {
      return Swal.fire({
        icon: "warning",
        title: "Name Required",
        text: "Please enter your full name.",
      });
    }

    // ==========================================
    // Password match
    // ==========================================

    if (password !== confirmPassword) {
      return Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "Passwords do not match.",
      });
    }

    // ==========================================
    // Password length
    // ==========================================

    if (password.length < 6) {
      return Swal.fire({
        icon: "warning",
        title: "Weak Password",
        text: "Password must be at least 6 characters.",
      });
    }

    try {
      setLoading(true);

      // ========================================
      // Firebase Registration
      // ========================================

      await createUser(
        email,
        password,
        name
      );

      // ========================================
      // Success
      // ========================================

      await Swal.fire({
        icon: "success",
        title: "Welcome to JobNest! 🎉",
        text: "Your account has been created successfully.",
        timer: 1800,
        showConfirmButton: false,
      });

      form.reset();

      navigate("/");
    } catch (error) {
      console.error("Registration Error:", error);

      // ========================================
      // Firebase Errors
      // ========================================

      let message =
        "Something went wrong. Please try again.";

      switch (error.code) {
        case "auth/email-already-in-use":
          message =
            "This email is already registered. Please login instead.";
          break;

        case "auth/invalid-email":
          message =
            "Please enter a valid email address.";
          break;

        case "auth/weak-password":
          message =
            "Your password is too weak. Please choose a stronger password.";
          break;

        case "auth/network-request-failed":
          message =
            "Network error. Please check your internet connection.";
          break;

        case "auth/operation-not-allowed":
          message =
            "Email/password authentication is not enabled in Firebase.";
          break;

        default:
          message =
            error.message ||
            "Registration failed. Please try again.";
      }

      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: message,
      });
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Framer Motion
  // ==========================================

  const container = {
    hidden: {},

    show: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 25,
    },

    show: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-white px-4 py-10">

      {/* =====================================================
          OUTSIDE CARD BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Top Left Gray Glow */}

        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gray-100/70 blur-3xl"
        />

        {/* Bottom Right Gray Glow */}

        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-gray-100/70 blur-3xl"
        />

        {/* Floating Dot */}

        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[15%] top-[20%] h-3 w-3 rounded-full bg-gray-300"
        />

        {/* Floating Dot */}

        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[20%] top-[25%] h-2 w-2 rounded-full bg-gray-300"
        />

      </div>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center justify-center">

        {/* =================================================
            REGISTER CARD
        ================================================= */}

        <div className="grid w-full overflow-hidden rounded-[32px] border border-gray-200/70 bg-white/90 shadow-2xl shadow-gray-200/60 backdrop-blur-xl lg:grid-cols-2">

          {/* =================================================
              LEFT SIDE
          ================================================= */}


          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="relative hidden overflow-hidden bg-indigo-600 p-12 text-white lg:flex lg:flex-col lg:justify-between"
          >

            {/* Decorative Circle */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[50px] border-white/10"
            />

            {/* Bottom Decoration */}

            <motion.div
              animate={{
                y: [0, 20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/5"
            />

            <div className="relative z-10">

              {/* Logo */}

              <Link
                to="/"
                className="flex items-center gap-3"
              >
                <motion.div
                  whileHover={{
                    rotate: -8,
                    scale: 1.08,
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-lg"
                >
                  <BriefcaseBusiness size={25} />
                </motion.div>

                <div>

                  <h1 className="text-2xl font-black">
                    Job
                    <span className="text-indigo-200">
                      Nest
                    </span>
                  </h1>

                  <p className="text-[9px] font-medium tracking-[0.25em] text-indigo-200">
                    FIND YOUR FUTURE
                  </p>

                </div>
              </Link>

              {/* Heading */}

              <div className="mt-20">

                <div className="mb-5 flex items-center gap-2 text-indigo-200">

                  <Sparkles size={18} />

                  <span className="text-sm font-bold">
                    YOUR NEXT CHAPTER STARTS HERE
                  </span>

                </div>

                <h2 className="text-5xl font-black leading-[1.08]">

                  Build your

                  <br />

                  <span className="text-indigo-200">
                    future today.
                  </span>

                </h2>

                <p className="mt-6 max-w-md text-base leading-7 text-indigo-100">
                  Create your account and discover
                  opportunities that match your skills,
                  passion and career goals.
                </p>

              </div>

              {/* Features */}

              <div className="mt-12 space-y-4">

                {[
                  "Discover thousands of opportunities",
                  "Build your professional profile",
                  "Connect with amazing companies",
                ].map((feature, index) => (

                  <motion.div
                    key={feature}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: 0.7 + index * 0.15,
                    }}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={19}
                      className="text-indigo-200"
                    />

                    <span className="text-sm font-medium text-indigo-50">
                      {feature}
                    </span>

                  </motion.div>

                ))}

              </div>

            </div>

            {/* Footer */}

            <p className="relative z-10 text-xs text-indigo-200">
              © 2026 JobNest. Your career, your journey.
            </p>

          </motion.div>

          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="p-6 sm:p-10 lg:p-12"
          >

            {/* Mobile Logo */}

            <motion.div
              variants={item}
              className="mb-8 flex items-center gap-3 lg:hidden"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <BriefcaseBusiness size={22} />
              </div>

              <h1 className="text-xl font-black text-gray-900">
                Job
                <span className="text-indigo-600">
                  Nest
                </span>
              </h1>

            </motion.div>

            {/* Header */}

            <motion.div variants={item}>

              <p className="mb-2 text-sm font-bold text-indigo-600">
                CREATE ACCOUNT
              </p>

              <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                Start your journey
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Join JobNest and take the next step in your
                career.
              </p>

            </motion.div>

            {/* =================================================
                FORM
            ================================================= */}

            <form
              onSubmit={handleRegister}
              className="mt-8 space-y-5"
            >

              {/* Name */}

              <motion.div variants={item}>

                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Full Name
                </label>

                <div className="group relative">

                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-indigo-600"
                  />

                  <input
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                    disabled={loading}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                  />

                </div>

              </motion.div>

              {/* Email */}

              <motion.div variants={item}>

                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Email Address
                </label>

                <div className="group relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-indigo-600"
                  />

                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    disabled={loading}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                  />

                </div>

              </motion.div>

              {/* Password */}

              <motion.div variants={item}>

                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Password
                </label>

                <div className="group relative">

                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-indigo-600"
                  />

                  <input
                    name="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Create a strong password"
                    required
                    disabled={loading}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                  />

                  <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-indigo-600 disabled:cursor-not-allowed"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </motion.div>

              {/* Confirm Password */}

              <motion.div variants={item}>

                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Confirm Password
                </label>

                <div className="group relative">

                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-indigo-600"
                  />

                  <input
                    name="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Confirm your password"
                    required
                    disabled={loading}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                  />

                  <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-indigo-600 disabled:cursor-not-allowed"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </motion.div>

              {/* Terms */}

              <motion.div
                variants={item}
                className="flex items-start gap-3"
              >

                <input
                  type="checkbox"
                  required
                  disabled={loading}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />

                <p className="text-xs leading-5 text-gray-500">

                  I agree to the{" "}

                  <span className="cursor-pointer font-bold text-indigo-600">
                    Terms & Conditions
                  </span>

                  {" "}and{" "}

                  <span className="cursor-pointer font-bold text-indigo-600">
                    Privacy Policy
                  </span>

                  .

                </p>

              </motion.div>

              {/* Button */}

              <motion.div variants={item}>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={
                    !loading
                      ? {
                          scale: 1.015,
                          boxShadow:
                            "0px 15px 35px rgba(79,70,229,0.25)",
                        }
                      : {}
                  }
                  whileTap={
                    !loading
                      ? {
                          scale: 0.97,
                        }
                      : {}
                  }
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
                >

                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Account

                      <motion.span
                        initial={{
                          x: 0,
                        }}
                        whileHover={{
                          x: 5,
                        }}
                      >
                        <ArrowRight size={18} />
                      </motion.span>
                    </>
                  )}

                </motion.button>

              </motion.div>

            </form>

            {/* Login */}

            <motion.p
              variants={item}
              className="mt-7 text-center text-sm text-gray-500"
            >

              Already have an account?{" "}

              <Link
                to="/login"
                className="font-bold text-indigo-600 transition hover:text-indigo-700"
              >
                Sign in
              </Link>

            </motion.p>

            {/* Bottom */}

            <motion.div
              variants={item}
              className="mt-8 flex items-center gap-3"
            >

              <div className="h-px flex-1 bg-gray-200" />

              <span className="text-[10px] font-medium uppercase tracking-widest text-gray-400">
                Secure Registration
              </span>

              <div className="h-px flex-1 bg-gray-200" />

            </motion.div>

          </motion.div>

        </div>

      </div>

    </div>
  );
};

export default Register;