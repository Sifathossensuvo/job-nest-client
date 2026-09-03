import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  Heart,
} from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerLinks = {
    "For Job Seekers": [
      {
        name: "Find Jobs",
        path: "/jobs",
      },
      {
        name: "Companies",
        path: "/companies",
      },
      {
        name: "Career Advice",
        path: "/career-advice",
      },
      {
        name: "Resume Builder",
        path: "/resume-builder",
      },
      {
        name: "Salary Guide",
        path: "/salary",
      },
    ],

    "For Employers": [
      {
        name: "Post a Job",
        path: "/post-job",
      },
      {
        name: "Find Candidates",
        path: "/candidates",
      },
      {
        name: "Pricing",
        path: "/pricing",
      },
      {
        name: "Employer Resources",
        path: "/employer-resources",
      },
    ],

    Company: [
      {
        name: "About Us",
        path: "/about",
      },
      {
        name: "Contact",
        path: "/contact",
      },
      {
        name: "Privacy Policy",
        path: "/privacy",
      },
      {
        name: "Terms & Conditions",
        path: "/terms",
      },
    ],
  };

  const socialLinks = [
    {
      icon: FaFacebookF,
      label: "Facebook",
      href: "#",
    },
    {
      icon: FaTwitter,
      label: "Twitter",
      href: "#",
    },
    {
      icon: FaLinkedinIn,
      label: "LinkedIn",
      href: "#",
    },
    {
      icon: FaInstagram,
      label: "Instagram",
      href: "#",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-gray-950 text-white">



      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Glow 1 */}

        <motion.div
          animate={{
            x: [0, 70, 0],
            y: [0, -30, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl"
        />

        {/* Glow 2 */}

        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-indigo-500/10 blur-3xl"
        />

        {/* Floating dot */}

        <motion.div
          animate={{
            y: [0, -15, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[12%] top-[30%] h-1.5 w-1.5 rounded-full bg-indigo-400"
        />

        <motion.div
          animate={{
            y: [0, 15, 0],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[18%] top-[25%] h-2 w-2 rounded-full bg-indigo-400"
        />

      </div>



      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10">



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
          }}
          className="relative mb-16 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl sm:p-10"
        >

          {/* CTA Glow */}

          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-600/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">

            <div>

              <div className="mb-3 flex items-center gap-2">

                <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
                  Your next opportunity
                </span>

              </div>

              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                Ready to find your
                <span className="text-indigo-400">
                  {" "}dream job?
                </span>
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                Discover opportunities that match your
                skills, experience and career goals.
              </p>

            </div>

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
                className="group flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-900/30 transition hover:bg-indigo-500"
              >
                Explore Jobs

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>

          </div>
        </motion.div>



        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">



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
            }}
            transition={{
              duration: 0.6,
            }}
          >

            {/* Logo */}

            <Link
              to="/"
              className="group inline-flex items-center gap-3"
            >

              <motion.div
                whileHover={{
                  rotate: -8,
                  scale: 1.05,
                }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
              >
                <BriefcaseBusiness size={24} />
              </motion.div>

              <div>

                <h2 className="text-2xl font-black tracking-tight">
                  Job
                  <span className="text-indigo-400">
                    Nest
                  </span>
                </h2>

                <p className="-mt-1 text-[9px] font-medium tracking-[0.25em] text-gray-500">
                  FIND YOUR FUTURE
                </p>

              </div>

            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
              We helps talented people discover
              meaningful opportunities and helps companies
              find the right people to build their future.
            </p>

            {/* Contact */}

            <div className="mt-6 space-y-3">

              <div className="flex items-center gap-3 text-sm text-gray-400">

                <Mail
                  size={16}
                  className="text-indigo-400"
                />

                sifathossensuvo@gmail.com

              </div>

              <div className="flex items-center gap-3 text-sm text-gray-400">

                <Phone
                  size={16}
                  className="text-indigo-400"
                />

                +12345678910

              </div>

              <div className="flex items-center gap-3 text-sm text-gray-400">

                <MapPin
                  size={16}
                  className="text-indigo-400"
                />

              Dhaka, Bangladesh
              </div>

            </div>

            {/* Social */}

            <div className="mt-7 flex items-center gap-2">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{
                      y: -4,
                      scale: 1.05,
                    }}
                    whileTap={{
                      scale: 0.9,
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-400 transition hover:border-indigo-500/30 hover:bg-indigo-600 hover:text-white"
                  >
                    <Icon size={17} />
                  </motion.a>
                );
              })}

            </div>

          </motion.div>


          {Object.entries(footerLinks).map(
            ([title, links], columnIndex) => (

              <motion.div
                key={title}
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
                }}
                transition={{
                  duration: 0.6,
                  delay: columnIndex * 0.1,
                }}
              >

                <h3 className="mb-5 text-sm font-bold text-white">
                  {title}
                </h3>

                <ul className="space-y-3">

                  {links.map((link) => (

                    <li key={link.name}>

                      <Link
                        to={link.path}
                        className="group inline-flex items-center gap-1 text-sm text-gray-400 transition hover:text-indigo-400"
                      >
                        <span>
                          {link.name}
                        </span>

                        <ArrowUpRight
                          size={13}
                          className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />

                      </Link>

                    </li>

                  ))}

                </ul>

              </motion.div>

            )
          )}

        </div>


        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />



        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-gray-500">
            © 2026 JobNest. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-xs text-gray-500">
            Made with
            <Heart
              size={13}
              className="fill-indigo-500 text-indigo-500"
            />
            for better careers.
          </p>

          <div className="flex items-center gap-5 text-xs text-gray-500">

            <Link
              to="/privacy"
              className="transition hover:text-gray-300"
            >
              Privacy
            </Link>

            <Link
              to="/terms"
              className="transition hover:text-gray-300"
            >
              Terms
            </Link>

            <Link
              to="/contact"
              className="transition hover:text-gray-300"
            >
              Contact
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;