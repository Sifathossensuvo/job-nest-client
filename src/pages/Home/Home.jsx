import { useEffect, useRef, useState } from "react";
import heroBg from "../../assets/banner-bg-best.jpg";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock3,
  DollarSign,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
  Globe2,
  Heart,
  Rocket,
  Target,
  Layers3,
} from "lucide-react";

import { FiBriefcase } from "react-icons/fi";

const Home = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch jobs");
        }
        return res.json();
      })
      .then((data) => {
        setJobs(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Jobs fetch error:", error);
        setJobs([]);
      });
  }, []);


  const formatSalary = (salary) => {
    if (!salary) return "Salary not specified";

    // If old/string salary data exists
    if (typeof salary === "string") {
      return salary;
    }

    // If server sends salary object
    if (typeof salary === "object") {
      const { min, max, currency, period } = salary;

      const symbol =
        currency === "USD"
          ? "$"
          : currency === "EUR"
          ? "€"
          : currency === "GBP"
          ? "£"
          : currency === "BDT" || currency === "TK"
          ? "৳"
          : currency || "";

      const formattedMin =
        typeof min === "number" ? min.toLocaleString() : min;

      const formattedMax =
        typeof max === "number" ? max.toLocaleString() : max;

      let salaryText = "";

      if (min && max) {
        salaryText = `${symbol}${formattedMin} - ${symbol}${formattedMax}`;
      } else if (min) {
        salaryText = `${symbol}${formattedMin}`;
      } else if (max) {
        salaryText = `${symbol}${formattedMax}`;
      } else {
        salaryText = "Salary not specified";
      }

      if (period) {
        salaryText += ` / ${period}`;
      }

      return salaryText;
    }

    return "Salary not specified";
  };

  const getJobIcon = () => {
    return FiBriefcase;
  };


  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 70,
    damping: 25,
    mass: 0.6,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 70,
    damping: 25,
    mass: 0.6,
  });

  const rotateX = useTransform(smoothY, [-500, 500], [5, -5]);
  const rotateY = useTransform(smoothX, [-500, 500], [-5, 5]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX - window.innerWidth / 2;
      const y = e.clientY - window.innerHeight / 2;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);



  const stats = [
    {
      value: "25K+",
      label: "Active Jobs",
      icon: BriefcaseBusiness,
    },
    {
      value: "12K+",
      label: "Companies",
      icon: Building2,
    },
    {
      value: "85K+",
      label: "Job Seekers",
      icon: Users,
    },
    {
      value: "95%",
      label: "Success Rate",
      icon: TrendingUp,
    },
  ];

  const companies = [
    "Microsoft",
    "Google",
    "Amazon",
    "Spotify",
    "Adobe",
    "Netflix",
    "Stripe",
    "Meta",
  ];

  const features = [
    {
      icon: Target,
      title: "Find What Fits You",
      description:
        "Smart job discovery helps you find opportunities that actually match your skills and goals.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Opportunities",
      description:
        "Discover quality opportunities from companies looking for talented people like you.",
    },
    {
      icon: Rocket,
      title: "Grow Your Career",
      description:
        "Build your profile, discover new possibilities and take your career to the next level.",
    },
  ];



  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardReveal = {
    hidden: {
      opacity: 0,
      y: 35,
      scale: 0.985,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <main className="overflow-hidden bg-white mt-1 text-gray-900">



      <section className="relative min-h-[860px] overflow-hidden pt-20 text-white">

        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/30 to-black/65" />
        </div>

        <motion.div
          animate={{
            opacity: [0.08, 0.14, 0.08],
            scale: [1, 1.04, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-indigo-600/20 mix-blend-soft-light"
        />

        {[...Array(22)].map((_, index) => (
          <motion.span
            key={index}
            animate={{
              y: [0, -14, 0],
              opacity: [0.08, 0.55, 0.08],
              scale: [0.8, 1.25, 0.8],
            }}
            transition={{
              duration: 4 + (index % 5),
              repeat: Infinity,
              delay: index * 0.15,
              ease: "easeInOut",
            }}
            className="absolute h-1 w-1 rounded-full bg-white/80"
            style={{
              left: `${4 + ((index * 19) % 92)}%`,
              top: `${8 + ((index * 31) % 78)}%`,
            }}
          />
        ))}

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 lg:px-10 lg:pt-24">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-6xl text-center"
          >

            <motion.div variants={fadeUp}>
              <motion.div
                whileHover={{
                  y: -2,
                  scale: 1.015,
                }}
                transition={{
                  duration: 0.2,
                }}
                className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-[10px] font-black tracking-[0.16em] text-indigo-200 shadow-2xl shadow-black/20 backdrop-blur-xl sm:text-xs"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-indigo-400" />
                </span>

                CAREERS MOVE FORWARD HERE
              </motion.div>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mx-auto mt-8 max-w-5xl text-5xl font-black leading-[0.94] tracking-[-0.055em] sm:text-7xl lg:text-[96px]"
            >
              Find work that
              <br />

              <span className="relative inline-block">

                <span className="bg-gradient-to-r from-indigo-300 via-white to-indigo-300 bg-clip-text text-transparent">
                  moves you forward.
                </span>

                <motion.span
                  animate={{
                    opacity: [0, 1, 0],
                    x: ["-20%", "110%"],
                  }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute left-0 top-0 h-full w-16 -skew-x-12 bg-white/20 blur-xl"
                />

              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-gray-400 sm:text-lg"
            >
              Search thousands of real opportunities, discover companies worth
              joining, and take your next career step with confidence.
            </motion.p>

            {/* Search panel */}

            <motion.div
              variants={fadeUp}
              className="mx-auto mt-10 max-w-5xl"
            >
              <motion.div
                whileHover={{
                  y: -2,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="rounded-[24px] border border-white/10 bg-white/[0.055] p-2 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
              >

                <div className="grid gap-2 md:grid-cols-[1.35fr_1fr_auto]">

                  <div className="group flex items-center gap-3 rounded-[18px] border border-transparent bg-black/20 px-4 py-4 transition focus-within:border-indigo-500/40 focus-within:bg-black/30">
                    <Search size={20} className="shrink-0 text-indigo-300" />

                    <input
                      type="text"
                      placeholder="Job title, skill or keyword"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </div>

                  <div className="group flex items-center gap-3 rounded-[18px] border border-transparent bg-black/20 px-4 py-4 transition focus-within:border-indigo-500/40 focus-within:bg-black/30">
                    <MapPin size={20} className="shrink-0 text-indigo-300" />

                    <input
                      type="text"
                      placeholder="City or remote"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </div>

                  <motion.button
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="group flex items-center justify-center gap-2 rounded-[18px] bg-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-900/30 transition hover:bg-indigo-500"
                  >
                    Search Jobs

                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </motion.button>

                </div>

              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500"
            >
              <span className="mr-1">Popular:</span>

              {[
                "React Developer",
                "UI/UX Designer",
                "Product Manager",
                "Remote",
              ].map((item) => (
                <motion.button
                  key={item}
                  whileHover={{
                    y: -2,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 transition hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300"
                >
                  {item}
                </motion.button>
              ))}

            </motion.div>

          </motion.div>

          {/* Premium visual */}

          <motion.div
            style={{
              rotateX,
              rotateY,
            }}
            initial={{
              opacity: 0,
              y: 60,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto mt-20 max-w-5xl [transform-style:preserve-3d]"
          >

            {/* Floating cards */}

            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-3 top-10 z-20 hidden w-60 rounded-2xl border border-white/10 bg-[#111116]/95 p-4 shadow-2xl backdrop-blur-xl sm:block lg:-left-24"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 size={20} />
                </div>

                <div>
                  <p className="text-xs font-bold">Application sent</p>

                  <p className="mt-1 text-[10px] text-gray-500">
                    Frontend Developer
                  </p>
                </div>

              </div>

            </motion.div>

            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 top-24 z-20 hidden w-60 rounded-2xl border border-white/10 bg-[#111116]/95 p-4 shadow-2xl backdrop-blur-xl sm:block lg:-right-24"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
                  <TrendingUp size={19} />
                </div>

                <div>
                  <p className="text-xs font-bold">Profile visibility</p>

                  <p className="mt-1 text-[10px] text-emerald-400">
                    +42% this month
                  </p>
                </div>

              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">

                <motion.div
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: "78%",
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 0.8,
                    ease: "easeOut",
                  }}
                  className="h-full rounded-full bg-indigo-500"
                />

              </div>

            </motion.div>

            {/* Main glass dashboard */}

            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0d0d12]/90 p-3 shadow-[0_45px_120px_rgba(0,0,0,0.58)] backdrop-blur-2xl sm:p-5">

              <div className="absolute right-20 top-0 h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />

              {/* Dashboard header */}

              <div className="relative flex items-center justify-between border-b border-white/10 pb-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-900/30">
                    <BriefcaseBusiness size={19} />
                  </div>

                  <div className="hidden sm:block">
                    <p className="text-xs font-bold">JobNest</p>

                    <p className="text-[10px] text-gray-500">
                      Your career, in one place
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-3">

                  <div className="hidden items-center gap-2 rounded-full border border-white/5 bg-white/[0.035] px-3 py-1.5 sm:flex">

                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                    <span className="text-[10px] text-gray-400">
                      Live opportunities
                    </span>

                  </div>

                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
                  </div>

                </div>

              </div>

              <div className="relative grid gap-4 pt-5 md:grid-cols-[0.72fr_1.28fr]">

                {/* Profile panel */}

                <motion.div
                  whileHover={{
                    y: -3,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="rounded-2xl border border-white/5 bg-white/[0.035] p-5"
                >

                  <div className="flex items-center gap-4">

                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-300 to-indigo-700 text-lg font-black shadow-lg shadow-indigo-900/30">
                      S

                      <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#111116] bg-emerald-400" />
                    </div>

                    <div>
                      <p className="font-bold">Career profile</p>

                      <p className="mt-1 text-xs text-gray-500">
                        87% complete
                      </p>
                    </div>

                  </div>

                  <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">

                    <motion.div
                      initial={{
                        width: 0,
                      }}
                      animate={{
                        width: "87%",
                      }}
                      transition={{
                        duration: 1.2,
                        delay: 0.8,
                        ease: "easeOut",
                      }}
                      className="h-full rounded-full bg-indigo-500"
                    />

                  </div>

                  <div className="mt-6 space-y-3">

                    {[
                      "Profile optimized",
                      "Resume uploaded",
                      "Skills verified",
                    ].map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{
                          opacity: 0,
                          x: -8,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: 0.8 + index * 0.1,
                          duration: 0.4,
                        }}
                        className="flex items-center gap-2 text-xs text-gray-400"
                      >

                        <CheckCircle2
                          size={14}
                          className="text-indigo-400"
                        />

                        {item}

                        {index === 0 && (
                          <span className="ml-auto text-[10px] text-indigo-300">
                            Done
                          </span>
                        )}

                      </motion.div>
                    ))}

                  </div>

                </motion.div>

                {/* Recommended jobs */}

                <motion.div
                  whileHover={{
                    y: -3,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="rounded-2xl border border-white/5 bg-white/[0.035] p-5"
                >

                  <div className="flex items-center justify-between">

                    <div>

                      <p className="font-bold">
                        Recommended for you
                      </p>

                      <p className="mt-1 text-[10px] text-gray-500">
                        Opportunities matching your profile
                      </p>

                    </div>

                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-300">
                      <Sparkles size={15} />
                    </div>

                  </div>

                  <div className="mt-5 space-y-3">

                    {jobs.slice(0, 3).map((job, index) => {
                      const JobIcon = getJobIcon();

                      return (
                        <motion.div
                          key={job._id || job.id || `${job.jobTitle}-${index}`}
                          initial={{
                            opacity: 0,
                            x: 10,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            delay: 0.7 + index * 0.1,
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={{
                            x: 4,
                          }}
                          className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-3"
                        >

                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-300">
                            <JobIcon size={17} />
                          </div>

                          <div className="min-w-0">

                            <p className="truncate text-xs font-bold">
                              {job.role || job.jobTitle || "Untitled Job"}
                            </p>

                            <p className="mt-1 truncate text-[10px] text-gray-500">
                              {job.company || "Company"} •{" "}
                              {job.location || "Remote"}
                            </p>

                          </div>

                          <ArrowUpRight
                            size={14}
                            className="ml-auto shrink-0 text-gray-600"
                          />

                        </motion.div>
                      );
                    })}

                  </div>

                </motion.div>

              </div>

            </div>

          </motion.div>

        </div>

        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white to-transparent" />

      </section>



      <section className="border-b border-gray-100 bg-white py-10">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <motion.p
            initial={{
              opacity: 0,
              y: 10,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
            }}
            className="mb-8 text-center text-xs font-bold uppercase tracking-[0.25em] text-gray-400"
          >
            Trusted by ambitious teams around the world
          </motion.p>

          <div className="relative overflow-hidden">

            <motion.div
              animate={{
                x: [0, -1000],
              }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex min-w-max items-center gap-16"
            >

              {[...companies, ...companies].map(
                (company, index) => (
                  <div
                    key={`${company}-${index}`}
                    className="flex items-center gap-2 text-xl font-black text-gray-300 grayscale transition hover:text-gray-500"
                  >
                    <Building2 size={22} />
                    {company}
                  </div>
                )
              )}

            </motion.div>

          </div>

        </div>

      </section>


      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  variants={cardReveal}
                  whileHover={{
                    y: -6,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="group rounded-3xl border border-gray-100 bg-gray-50 p-6 transition hover:border-indigo-100 hover:bg-white hover:shadow-xl hover:shadow-indigo-100/40"
                >

                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon size={20} />
                  </div>

                  <p className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-xs font-medium text-gray-500">
                    {stat.label}
                  </p>

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </section>


<section className="bg-gray-50 py-24">

  <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">


    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}


      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
      }}
      className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
    >

      <div>

        <div className="mb-3 flex items-center gap-2 text-indigo-600">

          <span className="text-xs font-black uppercase tracking-[0.2em]">
            Opportunities
          </span>

        </div>

        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
          Featured
          <span className="text-indigo-600">
            {" "}jobs.
          </span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-6 text-gray-500">
          Hand-picked opportunities from companies
          looking for their next great hire.
        </p>

      </div>

      <Link
        to="/jobs"
        className="group inline-flex items-center gap-2 text-sm font-bold text-indigo-600"
      >
        View all jobs

        <ArrowRight
          size={17}
          className="transition group-hover:translate-x-1"
        />
      </Link>

    </motion.div>

    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.5,
      }}
      className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
    >

      {jobs.slice(0, 6).map((job, index) => {

        const JobIcon = getJobIcon();

        return (

          <Link
            key={job._id || job.id || `${job.role}-${index}`}
            to={`/job/${job._id || job.id}`}
            className="block"
          >

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.1,
              }}
              whileHover={{
                y: -7,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-100/30"
            >

              {/* Hover glow */}

              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-indigo-100 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100" />

              <div className="relative">

                <div className="flex items-start justify-between">

                  {/* Default React Icon */}

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                    <JobIcon size={22} />
                  </div>

                  <button
                    type="button"
                    onClick={(e) => e.preventDefault()}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-100 text-gray-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    <Heart size={16} />
                  </button>

                </div>

                <div className="mt-6">

                  <p className="text-xs font-bold text-indigo-600">
                    {job.company || "Company"}
                  </p>

                  <h3 className="mt-2 text-lg font-black tracking-tight text-gray-900">
                    {job.role || job.jobTitle || "Untitled Job"}
                  </h3>

                </div>

                <div className="mt-5 flex flex-wrap gap-2">

                  <span className="flex items-center gap-1.5 rounded-full bg-gray-50 px-3 py-1.5 text-[10px] font-semibold text-gray-500">
                    <MapPin size={12} />
                    {job.location || "Remote"}
                  </span>

                  <span className="flex items-center gap-1.5 rounded-full bg-gray-50 px-3 py-1.5 text-[10px] font-semibold text-gray-500">
                    <Clock3 size={12} />
                    {job.type || job.jobType || "Full Time"}
                  </span>

                </div>

                <div className="my-6 h-px bg-gray-100" />

                <div className="flex items-center justify-between">

                  <div>

                    <p className="flex items-center gap-1 text-sm font-black text-gray-900">

                      <DollarSign size={14} />

                      {formatSalary(job.salary)}

                    </p>

                    <p className="mt-1 text-[10px] text-gray-400">
                      Monthly salary
                    </p>

                  </div>

                  <motion.div
                    whileHover={{
                      scale: 1.06,
                      rotate: 3,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-500 transition group-hover:bg-indigo-600 group-hover:text-white"
                  >
                    <ArrowUpRight size={18} />
                  </motion.div>

                </div>

              </div>

            </motion.div>

          </Link>

        );

      })}

    </motion.div>

    {jobs.length > 6 && (
      <div className="mt-10 flex justify-center">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
        >
          See more
          <ArrowRight size={17} />
        </Link>
      </div>
    )}

  </div>

</section>



      <section className="relative overflow-hidden bg-white py-28">

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-50 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* Left */}

            <motion.div
              initial={{
                opacity: 0,
                x: -35,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <div className="mb-4 flex items-center gap-2 text-indigo-600">

                <Zap size={17} />

                <span className="text-xs font-black uppercase tracking-[0.2em]">
                  Why JobNest
                </span>

              </div>

              <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
                More than a
                <br />
                job board.
                <br />

                <span className="text-indigo-600">
                  A career platform.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-gray-500">
                JobNest is designed to help you move forward.
                From discovering the right opportunity to
                building a stronger professional profile,
                everything is built around your career.
              </p>

              <motion.div
                whileHover={{
                  scale: 1.015,
                }}
                transition={{
                  duration: 0.2,
                }}
                className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 px-5 py-4"
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Globe2 size={19} />
                </div>

                <div>

                  <p className="text-sm font-black text-gray-900">
                    Built for ambitious people
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Wherever your career takes you.
                  </p>

                </div>

              </motion.div>

            </motion.div>

            {/* Right */}

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="space-y-4"
            >

              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    variants={cardReveal}
                    whileHover={{
                      x: 6,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="group flex gap-5 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-100/20"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <div>

                      <h3 className="text-base font-black">
                        {feature.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {feature.description}
                      </p>

                    </div>

                    <ChevronRight
                      size={18}
                      className="ml-auto mt-1 shrink-0 text-gray-300 transition group-hover:translate-x-1 group-hover:text-indigo-500"
                    />

                  </motion.div>
                );
              })}

            </motion.div>

          </div>

        </div>

      </section>



      <section className="bg-gray-950 py-24 text-white">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* Visual */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.94,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >

              <div className="relative mx-auto max-w-lg">

                <div className="absolute inset-10 rounded-full bg-indigo-600/20 blur-[80px]" />

                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="relative mx-auto flex aspect-square max-w-[430px] items-center justify-center rounded-full border border-white/10"
                >

                  <div className="absolute inset-10 rounded-full border border-indigo-500/20" />

                  <div className="absolute inset-20 rounded-full border border-indigo-500/20" />

                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-32 w-32 items-center justify-center rounded-[35px] bg-indigo-600 shadow-2xl shadow-indigo-600/40"
                  >
                    <BriefcaseBusiness size={55} />
                  </motion.div>

                  {/* Floating icons */}

                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute left-4 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
                  >
                    <Search size={22} className="text-indigo-300" />
                  </motion.div>

                  <motion.div
                    animate={{
                      y: [0, 8, 0],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute right-4 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
                  >
                    <TrendingUp size={22} className="text-emerald-300" />
                  </motion.div>

                  <motion.div
                    animate={{
                      x: [0, 8, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute left-1/2 top-4 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
                  >
                    <Star size={22} className="text-yellow-300" />
                  </motion.div>

                </motion.div>

              </div>

            </motion.div>

            {/* Content */}

            <motion.div
              initial={{
                opacity: 0,
                x: 35,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <div className="mb-4 flex items-center gap-2 text-indigo-400">

                <Layers3 size={17} />

                <span className="text-xs font-black uppercase tracking-[0.2em]">
                  Built around you
                </span>

              </div>

              <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                Turn your
                <br />
                potential into
                <br />

                <span className="text-indigo-400">
                  possibility.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-gray-400">
                Whether you're searching for your first job,
                switching careers, or looking for your next
                big challenge, JobNest gives you the tools
                to make your move with confidence.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "Personalized job recommendations",
                  "Professional profile & resume",
                  "Direct access to growing companies",
                  "Career resources and insights",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                      <CheckCircle2 size={15} />
                    </div>

                    <span className="text-sm text-gray-300">
                      {item}
                    </span>

                  </div>
                ))}

              </div>

              <motion.div
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="mt-9 inline-block"
              >

                <Link
                  to="/register"
                  className="group flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-900/30 transition hover:bg-indigo-500"
                >
                  Build Your Profile

                  <ArrowRight
                    size={17}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

              </motion.div>

            </motion.div>

          </div>

        </div>

      </section>

      <section className="relative overflow-hidden bg-white py-28">

        <motion.div
          animate={{
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-100/70 blur-[100px]"
        />

        <div className="relative mx-auto max-w-5xl px-5 text-center">

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-200">
              <Rocket size={27} />
            </div>

            <h2 className="mt-8 text-4xl font-black tracking-tight sm:text-6xl">
              Your next chapter
              <br />
              starts

              <span className="text-indigo-600">
                {" "}today.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              Stop waiting for the right opportunity.
              Start creating it. Join thousands of ambitious
              people building their careers with JobNest.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

              <motion.div
                whileHover={{
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.98,
                }}
              >

                <Link
                  to="/jobs"
                  className="group flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-200 transition hover:bg-indigo-700"
                >
                  Explore Jobs

                  <ArrowRight
                    size={17}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

              </motion.div>

              <motion.div
                whileHover={{
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.98,
                }}
              >

                <Link
                  to="/register"
                  className="flex items-center justify-center rounded-xl border border-gray-200 bg-white px-7 py-4 text-sm font-bold text-gray-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
                >
                  Create Free Account
                </Link>

              </motion.div>

            </div>

          </motion.div>

        </div>

      </section>

    </main>
  );
};

export default Home;