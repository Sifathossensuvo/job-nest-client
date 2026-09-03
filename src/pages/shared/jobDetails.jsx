
import { useEffect, useState } from "react";
import { data, Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import axios from "axios";

import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  DollarSign,
  FileText,
  Globe2,
  Mail,
  Phone,
  Send,
  Sparkles,
  User,
  Users,
} from "lucide-react";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================================================
  // FORMAT SALARY
  // =========================================================

  const formatSalary = (salary) => {
    if (!salary) {
      return "Negotiable";
    }

    // If salary is already a string
    if (typeof salary === "string") {
      return salary;
    }

    // If salary is an object
    if (typeof salary === "object") {
      const {
        min,
        max,
        currency,
        period,
      } = salary;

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
        typeof min === "number"
          ? min.toLocaleString()
          : min;

      const formattedMax =
        typeof max === "number"
          ? max.toLocaleString()
          : max;

      let salaryText = "";

      if (min != null && max != null) {
        salaryText = `${symbol}${formattedMin} - ${symbol}${formattedMax}`;
      } else if (min != null) {
        salaryText = `${symbol}${formattedMin}`;
      } else if (max != null) {
        salaryText = `${symbol}${formattedMax}`;
      } else {
        salaryText = "Negotiable";
      }

      if (period) {
        salaryText += ` / ${period}`;
      }

      return salaryText;
    }

    return "Negotiable";
  };

  // =========================================================
  // GET JOB
  // =========================================================

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          "http://localhost:5000/jobs"
        );

        const data = response.data;

        const jobs = Array.isArray(data)
          ? data
          : [];

        const foundJob = jobs.find(
          (item) =>
            String(item?._id) === String(id) ||
            String(item?.id) === String(id)
        );

        if (!foundJob) {
          setJob(null);
          return;
        }

        setJob(foundJob);
      } catch (error) {
        console.error("Job fetch error:", error);

        setJob(null);

        Swal.fire({
          icon: "error",
          title: "Unable to Load Job",
          text: "We couldn't load this job. Please try again.",
          confirmButtonColor: "#4f46e5",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  // =========================================================
  // APPLY FORM
  // =========================================================

  const handleApply = async (e) => {
    e.preventDefault();

    if (!job) {
      return;
    }

    const form = e.target;

    const applicant = {
      jobId: id,
      jobTitle:
        job.role ||
        job.jobTitle ||
        job.title ||
        "Untitled Job",

      company: job.company || "Company",

      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      resume: form.resume.value,
      coverLetter: form.coverLetter.value,
    };
fetch('http://localhost:5000/job-applications', {
method: 'POST',
headers: {
  'content-type' : 'application/json'
},
body: JSON.stringify(applicant)

})
.then(res => res.json())
.then(data =>{
  console.log(data);
})


    try {
      /*
        =======================================================
        FUTURE APPLICATION API

        When backend is ready:

        await axios.post(
          "http://localhost:5000/applications",
          applicant
        );

        =======================================================
      */

      console.log("Application:", applicant);

      await Swal.fire({
        icon: "success",
        title: "Application Sent!",
        text: `Your application for ${
          job.role ||
          job.jobTitle ||
          job.title ||
          "this position"
        } has been submitted successfully.`,

        confirmButtonColor: "#4f46e5",
        confirmButtonText: "Awesome!",
      });

      form.reset();
    } catch (error) {
      console.error("Application error:", error);

      Swal.fire({
        icon: "error",
        title: "Application Failed",
        text: "Something went wrong. Please try again.",
        confirmButtonColor: "#4f46e5",
      });
    }
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center">

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-200"
          >
            <BriefcaseBusiness size={28} />
          </motion.div>

          <motion.p
            animate={{
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="mt-5 text-sm font-bold text-gray-500"
          >
            Loading job details...
          </motion.p>

        </div>
      </div>
    );
  }

  // =========================================================
  // JOB NOT FOUND
  // =========================================================

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-5">

        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600">
            <BriefcaseBusiness size={35} />
          </div>

          <h1 className="mt-6 text-3xl font-black text-gray-900">
            Job not found
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            The job you're looking for doesn't exist
            or has been removed.
          </p>

          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

        </div>

      </div>
    );
  }

  // =========================================================
  // NORMALIZED DATA
  // =========================================================

  const title =
    job.role ||
    job.jobTitle ||
    job.title ||
    "Untitled Position";

  const company =
    job.company ||
    "Company";

  const location =
    job.location ||
    "Not specified";

  const type =
    job.type ||
    job.jobType ||
    "Full Time";

  const salary =
    formatSalary(job.salary);

  const description =
    job.description ||
    "We are looking for a talented and motivated professional to join our team.";

  const deadline =
    job.deadline ||
    job.applicationDeadline ||
    "Open";

  const experience =
    job.experience ||
    "Experience not specified";

  const vacancies =
    job.vacancies ||
    job.positions ||
    "1";

  const category =
    job.category ||
    "General";

  const requirements =
    Array.isArray(job.requirements) &&
    job.requirements.length > 0
      ? job.requirements
      : [
          "Strong communication and problem-solving skills",
          "Ability to work independently and as part of a team",
          "Strong attention to detail",
          "Willingness to learn and grow",
        ];

  const responsibilities =
    Array.isArray(job.responsibilities) &&
    job.responsibilities.length > 0
      ? job.responsibilities
      : [
          "Work closely with the team to achieve company goals",
          "Deliver high-quality work within deadlines",
          "Communicate effectively with team members",
          "Continuously improve your skills and knowledge",
        ];

  const benefits =
    Array.isArray(job.benefits) &&
    job.benefits.length > 0
      ? job.benefits
      : [
          "Competitive salary",
          "Flexible working environment",
          "Professional growth opportunities",
          "Friendly and collaborative team",
        ];

  // =========================================================
  // ANIMATIONS
  // =========================================================

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.6,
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

  // =========================================================
  // UI
  // =========================================================

  return (
    <main className="min-h-screen overflow-hidden bg-gray-50 text-gray-900 mt-3">

      {/* =====================================================
          TOP HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-gray-950 pb-20 pt-32 text-white">

        {/* Background */}

        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, -40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[100px]"
        />

        <motion.div
          animate={{
            x: [0, -60, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-60 -right-40 h-[550px] w-[550px] rounded-full bg-indigo-500/10 blur-[110px]"
        />

        {/* Stars */}

        {[...Array(18)].map((_, index) => (
          <motion.span
            key={index}
            animate={{
              y: [0, -15, 0],
              opacity: [0.1, 0.7, 0.1],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 3 + (index % 4),
              repeat: Infinity,
              delay: index * 0.2,
            }}
            className="absolute h-1 w-1 rounded-full bg-white"
            style={{
              left: `${5 + ((index * 17) % 90)}%`,
              top: `${10 + ((index * 29) % 75)}%`,
            }}
          />
        ))}

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* Back */}

          <motion.div
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-white"
            >
              <ArrowLeft
                size={17}
                className="transition group-hover:-translate-x-1"
              />

              Back to home
            </Link>
          </motion.div>

          {/* Header */}

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"
          >

            <div>

              <motion.div
                variants={fadeUp}
                className="mb-5 flex flex-wrap items-center gap-2"
              >

                <span className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-indigo-300">
                  {category}
                </span>

                <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-emerald-300">
                  {type}
                </span>

              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              >
                {title}
              </motion.h1>

              <motion.div
                variants={fadeUp}
                className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400"
              >

                <span className="flex items-center gap-2">
                  <Building2
                    size={17}
                    className="text-indigo-400"
                  />
                  {company}
                </span>

                <span className="flex items-center gap-2">
                  <MapPin
                    size={17}
                    className="text-indigo-400"
                  />
                  {location}
                </span>

                <span className="flex items-center gap-2">
                  <Clock3
                    size={17}
                    className="text-indigo-400"
                  />
                  {type}
                </span>

              </motion.div>

            </div>

            {/* Apply */}

            <motion.a
              variants={fadeUp}
              href="#apply"
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-2xl shadow-indigo-900/40 transition hover:bg-indigo-500"
            >
              Apply Now

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </motion.a>

          </motion.div>

        </div>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="grid gap-8 lg:grid-cols-[1fr_390px]">

          {/* =================================================
              LEFT
          ================================================= */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.1,
            }}
            className="space-y-6"
          >

            {/* Overview */}

            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 gap-4 sm:grid-cols-4"
            >

              {/* Salary */}

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <DollarSign size={19} />
                </div>

                <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Salary
                </p>

                <p className="mt-1 text-sm font-black text-gray-900">
                  {salary}
                </p>

              </div>

              {/* Location */}

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <MapPin size={19} />
                </div>

                <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Location
                </p>

                <p className="mt-1 text-sm font-black text-gray-900">
                  {location}
                </p>

              </div>

              {/* Experience */}

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Users size={19} />
                </div>

                <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Experience
                </p>

                <p className="mt-1 text-sm font-black text-gray-900">
                  {experience}
                </p>

              </div>

              {/* Deadline */}

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <CalendarDays size={19} />
                </div>

                <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Deadline
                </p>

                <p className="mt-1 text-sm font-black text-gray-900">
                  {deadline}
                </p>

              </div>

            </motion.div>

            {/* Description */}

            <motion.section
              variants={fadeUp}
              className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <FileText size={20} />
                </div>

                <div>

                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                    About the role
                  </p>

                  <h2 className="text-xl font-black">
                    Job Description
                  </h2>

                </div>

              </div>

              <p className="mt-7 whitespace-pre-line text-sm leading-8 text-gray-600">
                {description}
              </p>

            </motion.section>

            {/* Responsibilities */}

            <motion.section
              variants={fadeUp}
              className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <BriefcaseBusiness size={20} />
                </div>

                <div>

                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                    What you'll do
                  </p>

                  <h2 className="text-xl font-black">
                    Responsibilities
                  </h2>

                </div>

              </div>

              <div className="mt-7 space-y-4">

                {responsibilities.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      x: 4,
                    }}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-indigo-600"
                    />

                    <p className="text-sm leading-6 text-gray-600">
                      {item}
                    </p>

                  </motion.div>
                ))}

              </div>

            </motion.section>

            {/* Requirements */}

            <motion.section
              variants={fadeUp}
              className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Sparkles size={20} />
                </div>

                <div>

                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                    What we need
                  </p>

                  <h2 className="text-xl font-black">
                    Requirements
                  </h2>

                </div>

              </div>

              <div className="mt-7 space-y-4">

                {requirements.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      x: 4,
                    }}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-indigo-600"
                    />

                    <p className="text-sm leading-6 text-gray-600">
                      {item}
                    </p>

                  </motion.div>
                ))}

              </div>

            </motion.section>

            {/* Benefits */}

            <motion.section
              variants={fadeUp}
              className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Globe2 size={20} />
                </div>

                <div>

                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                    Why join us
                  </p>

                  <h2 className="text-xl font-black">
                    Benefits
                  </h2>

                </div>

              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">

                {benefits.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl bg-gray-50 p-4 text-sm font-semibold text-gray-600"
                  >

                    <div className="flex items-center gap-2">

                      <CheckCircle2
                        size={16}
                        className="text-indigo-600"
                      />

                      {item}

                    </div>

                  </div>
                ))}

              </div>

            </motion.section>

          </motion.div>

          {/* =================================================
              RIGHT / APPLY FORM
          ================================================= */}

          <motion.aside
            id="apply"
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
            }}
            transition={{
              duration: 0.7,
            }}
            className="lg:sticky lg:top-28 lg:self-start"
          >

            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-gray-200/50">

              {/* Header */}

              <div className="relative overflow-hidden bg-gray-950 p-7 text-white">

                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                  }}
                  className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-600/20 blur-3xl"
                />

                <div className="relative">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-900/40">
                    <Send size={21} />
                  </div>

                  <h2 className="mt-5 text-2xl font-black">
                    Apply for this job
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Take the next step in your career.
                    Fill out the form and submit your
                    application.
                  </p>

                </div>

              </div>

              {/* Form */}

              <form
                onSubmit={handleApply}
                className="space-y-5 p-6"
              >

                {/* Name */}

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-wider text-gray-600">
                    Full Name
                  </label>

                  <div className="group relative">

                    <User
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-indigo-600"
                    />

                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>

                </div>

                {/* Email */}

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-wider text-gray-600">
                    Email Address
                  </label>

                  <div className="group relative">

                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-indigo-600"
                    />

                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>

                </div>

                {/* Phone */}

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-wider text-gray-600">
                    Phone Number
                  </label>

                  <div className="group relative">

                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-indigo-600"
                    />

                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+880 1XXXXXXXXX"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>

                </div>

                {/* Resume */}

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-wider text-gray-600">
                    Resume / CV Link
                  </label>

                  <div className="group relative">

                    <FileText
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-indigo-600"
                    />

                    <input
                      name="resume"
                      type="url"
                      required
                      placeholder="https://your-resume-link.com"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>

                </div>

                {/* Cover Letter */}

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-wider text-gray-600">
                    Cover Letter
                  </label>

                  <textarea
                    name="coverLetter"
                    required
                    rows="5"
                    placeholder="Tell the company why you're a great fit..."
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                  />

                </div>

                {/* Submit */}

                <motion.button
                  type="submit"
                  whileHover={{
                    scale: 1.02,
                    boxShadow:
                      "0px 15px 35px rgba(79,70,229,0.25)",
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
                >

                  Submit Application

                  <Send
                    size={17}
                    className="transition group-hover:translate-x-1"
                  />

                </motion.button>

                <div className="flex items-center justify-center gap-2 pt-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">

                  <CheckCircle2 size={13} />

                  Your information is secure

                </div>

              </form>

            </div>

          </motion.aside>

        </div>

      </section>

      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="bg-white py-20">

        <div className="mx-auto max-w-5xl px-5">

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
            className="relative overflow-hidden rounded-[32px] bg-indigo-600 px-7 py-14 text-center text-white shadow-2xl shadow-indigo-200 sm:px-14"
          >

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10"
            />

            <div className="relative">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-xl">
                <Sparkles size={23} />
              </div>

              <h2 className="mt-7 text-3xl font-black sm:text-4xl">
                Ready to take the next step?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-indigo-100">
                Don't let a great opportunity pass you by.
                Submit your application and start your next
                career chapter.
              </p>

              <motion.a
                href="#apply"
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-600 shadow-xl"
              >
                Apply Now
                <ArrowRight size={17} />
              </motion.a>

            </div>

          </motion.div>

        </div>

      </section>

    </main>
  );
};

export default JobDetails;

