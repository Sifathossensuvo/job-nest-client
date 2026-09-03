import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Globe2,
  HeartHandshake,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const stats = [
    {
      number: "10K+",
      label: "Job Opportunities",
      icon: BriefcaseBusiness,
    },
    {
      number: "2.5K+",
      label: "Companies",
      icon: Building2,
    },
    {
      number: "8K+",
      label: "Job Seekers",
      icon: Users,
    },
    {
      number: "95%",
      label: "Success Rate",
      icon: TrendingUp,
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Purpose Driven",
      description:
        "We believe finding the right career should be simple, meaningful and built around your goals.",
    },
    {
      icon: HeartHandshake,
      title: "People First",
      description:
        "Every feature we build is designed to create a better experience for job seekers and employers.",
    },
    {
      icon: ShieldCheck,
      title: "Trust & Safety",
      description:
        "We focus on creating a reliable environment where candidates and companies can connect with confidence.",
    },
    {
      icon: Zap,
      title: "Always Improving",
      description:
        "We continuously improve JobNest to make discovering opportunities faster and easier.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: UserRound,
      title: "Create Your Profile",
      description:
        "Build your professional profile and showcase your skills, experience and career goals.",
    },
    {
      number: "02",
      icon: Search,
      title: "Discover Opportunities",
      description:
        "Explore jobs from companies that match your interests, skills and ambitions.",
    },
    {
      number: "03",
      icon: BriefcaseBusiness,
      title: "Take The Next Step",
      description:
        "Apply to the opportunities that feel right and move closer to your dream career.",
    },
  ];

  const features = [
    "Smart job discovery",
    "Professional profiles",
    "Verified opportunities",
    "Company discovery",
    "Career resources",
    "Simple applications",
  ];

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="overflow-hidden bg-white text-gray-900 mt-2">


      <section className="relative isolate overflow-hidden bg-indigo-600">

        {/* Background Decorations */}

        <div className="pointer-events-none absolute inset-0">

          <motion.div
            animate={{
              x: [0, 80, 0],
              y: [0, -50, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-white/10 blur-3xl"
          />

          <motion.div
            animate={{
              x: [0, -70, 0],
              y: [0, 60, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-48 -right-48 h-[600px] w-[600px] rounded-full bg-indigo-400/30 blur-3xl"
          />

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute right-[15%] top-[15%] h-52 w-52 rounded-full border border-white/10"
          />

          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-[10%] left-[10%] h-32 w-32 rounded-full border border-white/10"
          />

        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8 lg:pb-32 lg:pt-28">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* Hero Content */}

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="max-w-2xl"
            >

              <motion.div
                variants={item}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md"
              >
                <Sparkles size={15} className="text-indigo-200" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-100">
                  About JobNest
                </span>
              </motion.div>

              <motion.h1
                variants={item}
                className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
              >
                Your career
                <br />
                deserves a
                <span className="text-indigo-200">
                  {" "}better start.
                </span>
              </motion.h1>

              <motion.p
                variants={item}
                className="mt-7 max-w-xl text-base leading-8 text-indigo-100 sm:text-lg"
              >
                JobNest is built to make finding the right opportunity
                simpler, smarter and more human. We connect ambitious
                people with companies where they can truly grow.
              </motion.p>

              <motion.div
                variants={item}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >

                <Link
                  to="/jobs"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-600 shadow-xl transition hover:bg-indigo-50"
                >
                  Explore Jobs

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  Join JobNest
                </Link>

              </motion.div>

            </motion.div>

            {/* Hero Visual */}

            <motion.div
              initial={{
                opacity: 0,
                x: 60,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.9,
                ease: "easeOut",
              }}
              className="relative mx-auto w-full max-w-xl"
            >

              {/* Main Glass Card */}

              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative rounded-[32px] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl sm:p-5"
              >

                <div className="rounded-[26px] bg-white p-5 shadow-xl sm:p-7">

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                        Your career
                      </p>

                      <h3 className="mt-1 text-xl font-black text-gray-900">
                        Find your next move
                      </h3>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                      <BriefcaseBusiness size={21} />
                    </div>

                  </div>

                  <div className="mt-7 rounded-2xl border border-gray-100 bg-gray-50 p-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                        <Search size={19} />
                      </div>

                      <div className="flex-1">
                        <p className="text-xs font-bold text-gray-400">
                          SEARCH
                        </p>

                        <p className="mt-1 text-sm font-bold text-gray-800">
                          Frontend Developer
                        </p>
                      </div>

                    </div>

                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">

                    <div className="rounded-2xl bg-indigo-50 p-4">
                      <Globe2
                        size={19}
                        className="text-indigo-600"
                      />

                      <p className="mt-3 text-xs font-medium text-gray-400">
                        LOCATION
                      </p>

                      <p className="mt-1 text-sm font-bold text-gray-800">
                        Anywhere
                      </p>
                    </div>

                    <div className="rounded-2xl bg-gray-50 p-4">
                      <TrendingUp
                        size={19}
                        className="text-indigo-600"
                      />

                      <p className="mt-3 text-xs font-medium text-gray-400">
                        OPPORTUNITIES
                      </p>

                      <p className="mt-1 text-sm font-bold text-gray-800">
                        Growing
                      </p>
                    </div>

                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-2xl bg-gray-900 p-4 text-white">

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
                        <CheckCircle2 size={17} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          STATUS
                        </p>

                        <p className="text-sm font-bold">
                          Career Ready
                        </p>
                      </div>

                    </div>

                    <ChevronRight size={19} className="text-gray-400" />

                  </div>

                </div>

              </motion.div>

              {/* Floating Card */}

              <motion.div
                animate={{
                  y: [0, -14, 0],
                  rotate: [0, 1, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-white/20 bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:block"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                    <CheckCircle2 size={21} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Opportunity
                    </p>

                    <p className="text-sm font-black text-gray-900">
                      Found for you
                    </p>
                  </div>

                </div>

              </motion.div>

              {/* Floating Spark */}

              <motion.div
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-3 top-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-md"
              >
                <Sparkles size={20} />
              </motion.div>

            </motion.div>

          </div>
        </div>
      </section>



      <section className="relative -mt-8 px-4">

        <div className="relative z-10 mx-auto max-w-6xl">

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
              amount: 0.3,
            }}
            transition={{
              duration: 0.7,
            }}
            className="grid overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-2xl shadow-gray-200/50 sm:grid-cols-2 lg:grid-cols-4"
          >

            {stats.map((stat, index) => {

              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className={`relative p-6 text-center ${
                    index !== stats.length - 1
                      ? "border-b border-gray-100 lg:border-b-0 lg:border-r"
                      : ""
                  }`}
                >

                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={20} />
                  </div>

                  <p className="mt-4 text-3xl font-black text-gray-900">
                    {stat.number}
                  </p>

                  <p className="mt-1 text-xs font-semibold text-gray-400">
                    {stat.label}
                  </p>

                </div>
              );
            })}

          </motion.div>

        </div>

      </section>


      <section className="px-4 py-24 sm:px-6 lg:px-8 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            <motion.div
              initial={{
                opacity: 0,
                x: -40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 0.7,
              }}
            >

              <div className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600">
                <span className="h-px w-8 bg-indigo-600" />
                OUR STORY
              </div>

              <h2 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl">
                Making the journey
                <br />
                <span className="text-indigo-600">
                  easier for everyone.
                </span>
              </h2>

              <p className="mt-7 text-base leading-8 text-gray-500">
                Searching for a job can feel overwhelming. Endless
                listings, complicated applications and uncertainty
                about where your career is heading can make the
                process harder than it needs to be.
              </p>

              <p className="mt-5 text-base leading-8 text-gray-500">
                JobNest was created with a simple idea: technology
                should make career opportunities easier to discover,
                understand and pursue.
              </p>

              <div className="mt-8 flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                  <Sparkles size={21} />
                </div>

                <div>
                  <p className="text-sm font-black text-gray-900">
                    Built for ambitious people
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Your next opportunity starts here.
                  </p>
                </div>

              </div>

            </motion.div>

            {/* Story Visual */}

            <motion.div
              initial={{
                opacity: 0,
                x: 40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 0.7,
              }}
              className="relative"
            >

              <div className="relative overflow-hidden rounded-[32px] bg-gray-950 p-7 shadow-2xl sm:p-10">

                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-600/20 blur-3xl" />

                <div className="relative">

                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-400">
                    THE JOBNEST IDEA
                  </p>

                  <h3 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl">
                    Discover.
                    <br />
                    Connect.
                    <br />
                    <span className="text-indigo-400">
                      Grow.
                    </span>
                  </h3>

                  <div className="mt-10 space-y-5">

                    {[
                      "Discover opportunities",
                      "Connect with companies",
                      "Build your future",
                    ].map((text, index) => (

                      <motion.div
                        key={text}
                        initial={{
                          opacity: 0,
                          x: -15,
                        }}
                        whileInView={{
                          opacity: 1,
                          x: 0,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          delay: index * 0.15,
                        }}
                        className="flex items-center gap-3"
                      >

                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-indigo-400">
                          <CheckCircle2 size={17} />
                        </div>

                        <span className="text-sm font-semibold text-gray-300">
                          {text}
                        </span>

                      </motion.div>

                    ))}

                  </div>

                </div>

              </div>

              <motion.div
                animate={{
                  rotate: [0, 5, 0],
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -right-5 hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:block"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <TrendingUp size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase text-gray-400">
                      Growth
                    </p>

                    <p className="text-sm font-black text-gray-900">
                      Starts with one step
                    </p>
                  </div>

                </div>

              </motion.div>

            </motion.div>

          </div>

        </div>

      </section>



      <section className="bg-gray-50 px-4 py-24 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-7xl">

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
            className="mx-auto max-w-2xl text-center"
          >

            <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              WHAT WE BELIEVE
            </p>

            <h2 className="mt-3 text-4xl font-black text-gray-900 sm:text-5xl">
              Built around
              <span className="text-indigo-600">
                {" "}people.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
              Everything we do is guided by a few simple principles
              that help us build a better career experience.
            </p>

          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4"
          >

            {values.map((value) => {

              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  variants={item}
                  whileHover={{
                    y: -8,
                  }}
                  className="group rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl hover:shadow-gray-200/50"
                >

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-6 text-lg font-black text-gray-900">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {value.description}
                  </p>

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </section>



      <section className="px-4 py-24 sm:px-6 lg:px-8 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">

            <motion.div
              initial={{
                opacity: 0,
                x: -30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
            >

              <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                HOW IT WORKS
              </p>

              <h2 className="mt-4 text-4xl font-black leading-tight text-gray-900 sm:text-5xl">
                From searching
                <br />
                to
                <span className="text-indigo-600">
                  {" "}starting.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                We keep the experience simple so you can focus on
                what actually matters — building your career.
              </p>

              <Link
                to="/jobs"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-indigo-600"
              >
                Start exploring

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{
                once: true,
              }}
              className="space-y-4"
            >

              {steps.map((step) => {

                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.number}
                    variants={item}
                    whileHover={{
                      x: 7,
                    }}
                    className="group flex gap-5 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-gray-200/50 sm:p-7"
                  >

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-100">
                      <Icon size={22} />
                    </div>

                    <div className="flex-1">

                      <div className="flex items-center justify-between gap-4">

                        <h3 className="text-lg font-black text-gray-900">
                          {step.title}
                        </h3>

                        <span className="text-xs font-black text-indigo-200">
                          {step.number}
                        </span>

                      </div>

                      <p className="mt-2 text-sm leading-7 text-gray-500">
                        {step.description}
                      </p>

                    </div>

                  </motion.div>
                );
              })}

            </motion.div>

          </div>

        </div>

      </section>



      <section className="px-4 pb-24 sm:px-6 lg:px-8">

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.97,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-indigo-600 px-7 py-14 sm:px-12 lg:px-16 lg:py-16"
        >

          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">

            <div>

              <div className="mb-5 flex items-center gap-2 text-indigo-200">
                <Sparkles size={17} />

                <span className="text-xs font-bold uppercase tracking-widest">
                  EVERYTHING YOU NEED
                </span>
              </div>

              <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl">
                A smarter way to
                <br />
                build your career.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
                JobNest brings the essential tools and opportunities
                together in one simple experience.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

              {features.map((feature, index) => (

                <motion.div
                  key={feature}
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    scale: 1.04,
                  }}
                  className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md"
                >

                  <CheckCircle2
                    size={18}
                    className="text-indigo-200"
                  />

                  <p className="mt-3 text-xs font-bold leading-5 text-white">
                    {feature}
                  </p>

                </motion.div>

              ))}

            </div>

          </div>

        </motion.div>

      </section>



      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">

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
          className="mx-auto max-w-3xl text-center"
        >

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <BriefcaseBusiness size={24} />
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">
            Ready for your
            <span className="text-indigo-600">
              {" "}next chapter?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            Your next opportunity could be closer than you think.
            Start exploring JobNest today.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <Link
              to="/jobs"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
            >
              Find Your Next Job

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-7 py-3.5 text-sm font-bold text-gray-700 transition hover:bg-gray-50"
            >
              Create Account
            </Link>

          </div>

        </motion.div>

      </section>

    </div>
  );
};

export default About;