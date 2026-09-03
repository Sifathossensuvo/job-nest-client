import { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BriefcaseBusiness,
  Search,
  Menu,
  X,
  ChevronDown,
  UserRound,
  LogIn,
  LogOut,
  User,
  Settings,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import AuthContext from "../../context/AuthContext";




const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [jobsOpen, setJobsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);



  const { user, logoutUser } = useContext(AuthContext);



  const navLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Find Jobs",
      path: "/jobs",
    },
    {
      name: "Add Jobs",
      path: "/addJobs",
    },
    {
      name: "About",
      path: "/about",
    },
  ];



  const handleLogout = async () => {
    try {
      await logoutUser();

      setUserMenuOpen(false);
      setMobileOpen(false);

      Swal.fire({
        icon: "success",
        title: "Signed Out",
        text: "You have been successfully logged out.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Logout Error:", error);

      Swal.fire({
        icon: "error",
        title: "Logout Failed",
        text: "Something went wrong. Please try again.",
      });
    }
  };



  const userInitial =
    user?.displayName?.charAt(0)?.toUpperCase() ||
    user?.email?.charAt(0)?.toUpperCase() ||
    "U";

  return (
    <>


      <motion.nav
        initial={{
          y: -80,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        className="fixed left-0 right-0 top-0 z-50"
      >
        <div className="mx-auto mt-3 max-w-7xl px-4">


          <div className="relative rounded-2xl border border-white/10 bg-[#080b18]/90 px-5 py-3 shadow-2xl shadow-indigo-950/30 backdrop-blur-xl">



            <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-2xl">

              <motion.div
                className="absolute -left-20 -top-24 h-56 w-56 rounded-full bg-indigo-600/20 blur-3xl"
                animate={{
                  x: [0, 100, 40, 0],
                  y: [0, 40, 90, 0],
                  scale: [1, 1.25, 0.9, 1],
                }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.div
                className="absolute -right-24 -top-20 h-60 w-60 rounded-full bg-violet-600/20 blur-3xl"
                animate={{
                  x: [0, -80, -30, 0],
                  y: [0, 70, 30, 0],
                  scale: [1, 0.9, 1.2, 1],
                }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.div
                className="absolute bottom-[-100px] left-1/3 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl"
                animate={{
                  x: [-50, 80, -20, -50],
                  y: [0, -60, -20, 0],
                  scale: [1, 1.15, 0.85, 1],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Moving Light */}

              <motion.div
                className="absolute inset-y-0 -left-1/2 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent blur-xl"
                animate={{
                  x: ["0%", "350%"],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Top Glow */}

              <motion.div
                className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent"
                animate={{
                  opacity: [0.2, 0.8, 0.2],
                  scaleX: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

            </div>



            <div className="relative z-10 flex items-center justify-between">



              <Link
                to="/"
                className="group flex items-center gap-2.5"
              >
                <motion.div
                  whileHover={{
                    rotate: -8,
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-900/40"
                >
                  <BriefcaseBusiness size={21} />
                </motion.div>

                <div>
                  <h1 className="text-xl font-black tracking-tight text-white">
                    Job
                    <span className="text-indigo-400">
                      Nest
                    </span>
                  </h1>

                  <p className="-mt-1 text-[9px] font-medium tracking-widest text-slate-500">
                    FIND YOUR FUTURE
                  </p>
                </div>
              </Link>



              <div className="hidden items-center gap-1 lg:flex">

                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `relative rounded-lg px-4 py-2 text-sm font-semibold transition ${
                        isActive
                          ? "text-indigo-400"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.name}

                        {isActive && (
                          <motion.span
                            layoutId="activeNav"
                            className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-indigo-400"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}



                <div className="relative">

                  <button
                    type="button"
                    onClick={() =>
                      setJobsOpen((prev) => !prev)
                    }
                    className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
                  >
                    Career

                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-300 ${
                        jobsOpen
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {jobsOpen && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 8,
                          scale: 0.97,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          y: 8,
                          scale: 0.97,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="absolute right-0 top-12 z-[100] w-52 overflow-hidden rounded-xl border border-white/10 bg-[#0b1020]/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl"
                      >

                        <Link
                          to="/career-advice"
                          onClick={() =>
                            setJobsOpen(false)
                          }
                          className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-indigo-500/10 hover:text-indigo-400"
                        >
                          Career Advice
                        </Link>

                        <Link
                          to="/resume-builder"
                          onClick={() =>
                            setJobsOpen(false)
                          }
                          className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-indigo-500/10 hover:text-indigo-400"
                        >
                          Resume Builder
                        </Link>

                        <Link
                          to="/salary"
                          onClick={() =>
                            setJobsOpen(false)
                          }
                          className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-indigo-500/10 hover:text-indigo-400"
                        >
                          Salary Guide
                        </Link>

                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>



              <div className="hidden items-center gap-2 lg:flex">

                {/* Search */}

                <motion.button
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/5 hover:text-indigo-400"
                >
                  <Search size={19} />
                </motion.button>



                {!user ? (
                  <>
                    {/* Login */}

                    <Link
                      to="/login"
                      className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-300 transition hover:bg-white/5 hover:text-indigo-400"
                    >
                      <LogIn size={17} />

                      Login
                    </Link>

                    {/* Get Started */}

                    <motion.div
                      whileHover={{
                        scale: 1.03,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                    >
                      <Link
                        to="/register"
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-950/50 transition hover:bg-indigo-500"
                      >
                        <UserRound size={17} />

                        Get Started
                      </Link>
                    </motion.div>
                  </>
                ) : (



                  <div className="relative">

                    <motion.button
                      whileHover={{
                        scale: 1.02,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      onClick={() =>
                        setUserMenuOpen(
                          !userMenuOpen
                        )
                      }
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 shadow-sm transition hover:border-indigo-400/30 hover:bg-white/10 hover:shadow-md"
                    >

                      {/* Avatar */}

                      <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-indigo-600 text-sm font-bold text-white">

                        {user.photoURL ? (
                          <img
                            src={user.photoURL}
                            alt={
                              user.displayName ||
                              "User"
                            }
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          userInitial
                        )}

                      </div>

                      {/* User Info */}

                      <div className="hidden max-w-[130px] text-left xl:block">

                        <p className="truncate text-sm font-bold text-white">
                          {user.displayName ||
                            "User"}
                        </p>

                        <p className="truncate text-[11px] text-slate-500">
                          {user.email}
                        </p>

                      </div>

                      <ChevronDown
                        size={15}
                        className={`text-slate-500 transition-transform duration-300 ${
                          userMenuOpen
                            ? "rotate-180"
                            : ""
                        }`}
                      />

                    </motion.button>



                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            y: 10,
                            scale: 0.95,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                          }}
                          exit={{
                            opacity: 0,
                            y: 10,
                            scale: 0.95,
                          }}
                          transition={{
                            duration: 0.2,
                          }}
                          className="absolute right-0 top-14 z-[100] w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020]/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl"
                        >

                          {/* User Header */}

                          <div className="mb-1 rounded-xl bg-white/5 px-4 py-3">

                            <div className="flex items-center gap-3">

                              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-indigo-600 font-bold text-white">

                                {user.photoURL ? (
                                  <img
                                    src={
                                      user.photoURL
                                    }
                                    alt={
                                      user.displayName ||
                                      "User"
                                    }
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  userInitial
                                )}

                              </div>

                              <div className="min-w-0">

                                <p className="truncate text-sm font-bold text-white">
                                  {user.displayName ||
                                    "User"}
                                </p>

                                <p className="truncate text-xs text-slate-500">
                                  {user.email}
                                </p>

                              </div>

                            </div>

                          </div>

                          {/* Profile */}

                          <Link
                            to="/profile"
                            onClick={() =>
                              setUserMenuOpen(
                                false
                              )
                            }
                            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-indigo-500/10 hover:text-indigo-400"
                          >
                            <User size={17} />

                            My Profile
                          </Link>

                          {/* Settings */}

                          <Link
                            to="/settings"
                            onClick={() =>
                              setUserMenuOpen(
                                false
                              )
                            }
                            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-indigo-500/10 hover:text-indigo-400"
                          >
                            <Settings
                              size={17}
                            />

                            Settings
                          </Link>

                          {/* Divider */}

                          <div className="my-1 h-px bg-white/10" />

                          {/* Logout */}

                          <button
                            onClick={
                              handleLogout
                            }
                            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-red-400 transition hover:bg-red-500/10"
                          >
                            <LogOut size={17} />

                            Sign Out
                          </button>

                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                )}

              </div>



              <button
                onClick={() =>
                  setMobileOpen(!mobileOpen)
                }
                className="rounded-xl p-2 text-slate-300 transition hover:bg-white/5 hover:text-white lg:hidden"
              >
                {mobileOpen ? (
                  <X size={24} />
                ) : (
                  <Menu size={24} />
                )}
              </button>

            </div>



            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{
                    height: 0,
                    opacity: 0,
                  }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  className="relative z-10 overflow-hidden lg:hidden"
                >

                  <div className="mt-4 border-t border-white/10 pt-4">

                    <div className="flex flex-col gap-1">

                      {/* Mobile Navigation */}

                      {navLinks.map((link) => (
                        <NavLink
                          key={link.name}
                          to={link.path}
                          onClick={() =>
                            setMobileOpen(false)
                          }
                          className={({ isActive }) =>
                            `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                              isActive
                                ? "bg-indigo-500/10 text-indigo-400"
                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                            }`
                          }
                        >
                          {link.name}
                        </NavLink>
                      ))}

                      {/* Career */}

                      <Link
                        to="/career-advice"
                        onClick={() =>
                          setMobileOpen(false)
                        }
                        className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
                      >
                        Career Advice
                      </Link>

                      <Link
                        to="/resume-builder"
                        onClick={() =>
                          setMobileOpen(false)
                        }
                        className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
                      >
                        Resume Builder
                      </Link>

                      <Link
                        to="/salary"
                        onClick={() =>
                          setMobileOpen(false)
                        }
                        className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
                      >
                        Salary Guide
                      </Link>



                      {!user ? (

                        <div className="mt-2 grid grid-cols-2 gap-2">

                          {/* Login */}

                          <Link
                            to="/login"
                            onClick={() =>
                              setMobileOpen(
                                false
                              )
                            }
                            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-center text-sm font-bold text-slate-300 transition hover:bg-white/10"
                          >
                            <LogIn size={16} />

                            Login
                          </Link>

                          {/* Register */}

                          <Link
                            to="/register"
                            onClick={() =>
                              setMobileOpen(
                                false
                              )
                            }
                            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-center text-sm font-bold text-white transition hover:bg-indigo-500"
                          >
                            <UserRound
                              size={16}
                            />

                            Get Started
                          </Link>

                        </div>

                      ) : (



                        <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-3">

                          {/* User Info */}

                          <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-indigo-600 font-bold text-white">

                              {user.photoURL ? (
                                <img
                                  src={
                                    user.photoURL
                                  }
                                  alt={
                                    user.displayName ||
                                    "User"
                                  }
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                userInitial
                              )}

                            </div>

                            <div className="min-w-0">

                              <p className="truncate text-sm font-bold text-white">
                                {user.displayName ||
                                  "User"}
                              </p>

                              <p className="truncate text-xs text-slate-500">
                                {user.email}
                              </p>

                            </div>

                          </div>

                          {/* Profile */}

                          <Link
                            to="/profile"
                            onClick={() =>
                              setMobileOpen(
                                false
                              )
                            }
                            className="mt-3 flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-indigo-500/10 hover:text-indigo-400"
                          >
                            <User size={17} />

                            My Profile
                          </Link>

                          {/* Settings */}

                          <Link
                            to="/settings"
                            onClick={() =>
                              setMobileOpen(
                                false
                              )
                            }
                            className="mt-1 flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-indigo-500/10 hover:text-indigo-400"
                          >
                            <Settings
                              size={17}
                            />

                            Settings
                          </Link>

                          {/* Logout */}

                          <button
                            onClick={
                              handleLogout
                            }
                            className="mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-red-400 transition hover:bg-red-500/10"
                          >
                            <LogOut size={17} />

                            Sign Out
                          </button>

                        </div>

                      )}

                    </div>

                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </motion.nav>


      <div className="h-24" />
    </>
  );
};

export default Navbar;