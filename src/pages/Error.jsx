import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  Search,
  Ghost,
  Sparkles,
} from "lucide-react";

const Error = () => {
  const floatingStars = Array.from({ length: 18 });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505] text-white">

      {/* =====================================================
          ANIMATED BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Large Glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[120px]"
        />

        {/* Top Left Glow */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 70, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-gray-700/10 blur-[100px]"
        />

        {/* Bottom Right Glow */}
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gray-600/10 blur-[110px]"
        />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating Stars */}
        {floatingStars.map((_, index) => (
          <motion.span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-white/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.1, 0.8, 0.1],
              scale: [0.7, 1.4, 0.7],
            }}
            transition={{
              duration: 2 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* =====================================================
          NAVBAR / LOGO
      ====================================================== */}

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="absolute left-0 right-0 top-0 z-20"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">

          <Link
            to="/"
            className="group flex items-center gap-3"
          >
            <motion.div
              whileHover={{
                rotate: -8,
                scale: 1.08,
              }}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <span className="text-lg font-black">
                J
              </span>
            </motion.div>

            <div>
              <h1 className="text-xl font-black tracking-tight">
                Job<span className="text-gray-500">Nest</span>
              </h1>

              <p className="text-[8px] font-medium tracking-[0.3em] text-gray-600">
                FIND YOUR FUTURE
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl sm:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
            <span className="text-xs font-medium text-gray-400">
              System Online
            </span>
          </div>

        </div>
      </motion.div>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <main className="relative z-10 flex min-h-screen items-center justify-center px-6 py-28">

        <div className="w-full max-w-4xl text-center">

          {/* Small Label */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
              duration: 0.6,
            }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl"
          >
            <Sparkles
              size={14}
              className="text-gray-300"
            />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
              Page Not Found
            </span>
          </motion.div>

          {/* =================================================
              HUGE 404
          ================================================== */}

          <div className="relative mx-auto w-fit">

            {/* Ghost behind */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-[0.04]"
            >
              <Ghost size={280} strokeWidth={1} />
            </motion.div>

            {/* 404 */}

            <motion.h1
              initial={{
                opacity: 0,
                scale: 0.5,
                filter: "blur(15px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="select-none text-[clamp(130px,25vw,280px)] font-black leading-none tracking-[-0.08em] text-white"
            >
              4
              <motion.span
                animate={{
                  rotate: [0, 5, -5, 0],
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block text-gray-600"
              >
                0
              </motion.span>
              4
            </motion.h1>

            {/* Underline */}
            <motion.div
              initial={{
                width: 0,
                opacity: 0,
              }}
              animate={{
                width: "70%",
                opacity: 1,
              }}
              transition={{
                delay: 0.8,
                duration: 1,
              }}
              className="mx-auto mt-[-20px] h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

          </div>

          {/* =================================================
              TEXT
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.6,
              duration: 0.7,
            }}
            className="mx-auto mt-10 max-w-xl"
          >

            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Lost your way?
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
              Looks like this page decided to disappear.
              Don't worry — your next opportunity is only
              one click away.
            </p>

          </motion.div>

          {/* =================================================
              BUTTONS
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.9,
              duration: 0.7,
            }}
            className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
          >

            {/* Home */}

            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.96,
              }}
            >
              <Link
                to="/"
                className="group flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-black shadow-xl shadow-white/5 transition hover:bg-gray-200"
              >
                <Home size={17} />

                Back to Home

                <motion.span
                  initial={{
                    x: 0,
                  }}
                  whileHover={{
                    x: 4,
                  }}
                >
                  <ArrowLeft
                    size={16}
                    className="rotate-180"
                  />
                </motion.span>
              </Link>
            </motion.div>

            {/* Jobs */}

            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.96,
              }}
            >
              <Link
                to="/jobs"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-bold text-gray-300 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
              >
                <Search size={17} />
                Explore Jobs
              </Link>
            </motion.div>

          </motion.div>

          {/* =================================================
              BOTTOM STATUS
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1.3,
              duration: 1,
            }}
            className="mx-auto mt-16 flex w-fit items-center gap-3 rounded-full border border-white/5 bg-white/[0.03] px-4 py-2"
          >

            <motion.span
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="h-1.5 w-1.5 rounded-full bg-white"
            />

            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gray-600">
              Error 404 • Page Doesn't Exist
            </span>

          </motion.div>

        </div>
      </main>

      {/* =====================================================
          BOTTOM FADE
      ====================================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

    </div>
  );
};

export default Error;