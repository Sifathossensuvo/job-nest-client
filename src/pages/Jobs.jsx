
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  DollarSign,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Navbar from "./shared/Navbar";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("All");
  const [location, setLocation] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then((res) => res.json())
      .then((data) => {
        setJobs(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to load jobs:", error);
        setLoading(false);
      });
  }, []);

  const formatSalary = (salary) => {
    if (!salary) return "Negotiable";

    if (typeof salary === "string") return salary;

    if (typeof salary === "number") {
      return `৳${salary.toLocaleString()}`;
    }

    if (typeof salary === "object") {
      const min = salary.min;
      const max = salary.max;
      const currency = salary.currency || "৳";

      if (min && max) {
        return `${currency}${Number(min).toLocaleString()} - ${currency}${Number(
          max
        ).toLocaleString()}`;
      }

      if (min) {
        return `${currency}${Number(min).toLocaleString()}`;
      }

      if (max) {
        return `${currency}${Number(max).toLocaleString()}`;
      }
    }

    return "Negotiable";
  };

  const jobTypes = useMemo(() => {
    const types = jobs
      .map((job) => job.type || job.jobType)
      .filter(Boolean);

    return ["All", ...new Set(types)];
  }, [jobs]);

  const locations = useMemo(() => {
    const values = jobs
      .map((job) => job.location)
      .filter(Boolean);

    return ["All", ...new Set(values)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const title = job.role || job.jobTitle || "";
      const company = job.company || "";
      const jobLocation = job.location || "";
      const type = job.type || job.jobType || "";

      const searchMatch =
        title.toLowerCase().includes(search.toLowerCase()) ||
        company.toLowerCase().includes(search.toLowerCase()) ||
        jobLocation.toLowerCase().includes(search.toLowerCase());

      const typeMatch = jobType === "All" || type === jobType;
      const locationMatch =
        location === "All" || jobLocation === location;

      return searchMatch && typeMatch && locationMatch;
    });
  }, [jobs, search, jobType, location]);

  return (
    <section className="min-h-screen bg-gray-50">

      {/* Hero */}

      <div className="relative overflow-hidden border-b border-gray-100 bg-white">

        <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-indigo-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 lg:px-10">

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="mx-auto max-w-3xl text-center"
          >

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-indigo-600">
              <BriefcaseBusiness size={14} />
              Career Opportunities
            </div>

            <h1 className="text-4xl font-black tracking-tight text-gray-900 sm:text-6xl">
              Find your next
              <span className="text-indigo-600"> opportunity.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Explore jobs from growing companies and discover an opportunity
              that matches your skills, goals, and ambitions.
            </p>

          </motion.div>

          {/* Search */}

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
              duration: 0.6,
              delay: 0.15,
            }}
            className="mx-auto mt-10 max-w-5xl"
          >

            <div className="rounded-3xl border border-gray-100 bg-white p-3 shadow-xl shadow-gray-200/50">

              <div className="flex flex-col gap-3 lg:flex-row">

                <div className="relative flex-1">

                  <Search
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search jobs, companies, or locations..."
                    className="h-14 w-full rounded-2xl bg-gray-50 pl-12 pr-12 text-sm font-medium text-gray-900 outline-none transition placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                    >
                      <X size={17} />
                    </button>
                  )}

                </div>

                <div className="flex flex-col gap-3 sm:flex-row">

                  <div className="relative">

                    <select
                      value={jobType}
                      onChange={(e) => setJobType(e.target.value)}
                      className="h-14 w-full min-w-[170px] appearance-none rounded-2xl bg-gray-50 px-5 pr-10 text-sm font-bold text-gray-700 outline-none transition focus:ring-2 focus:ring-indigo-100 sm:w-auto"
                    >
                      {jobTypes.map((type) => (
                        <option key={type} value={type}>
                          {type === "All" ? "All job types" : type}
                        </option>
                      ))}
                    </select>

                    <SlidersHorizontal
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                  </div>

                  <div className="relative">

                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="h-14 w-full min-w-[170px] appearance-none rounded-2xl bg-gray-50 px-5 pr-10 text-sm font-bold text-gray-700 outline-none transition focus:ring-2 focus:ring-indigo-100 sm:w-auto"
                    >
                      {locations.map((item) => (
                        <option key={item} value={item}>
                          {item === "All" ? "All locations" : item}
                        </option>
                      ))}
                    </select>

                    <MapPin
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

      {/* Jobs */}

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>

            <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">
              Explore openings
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight text-gray-900">
              Available jobs
            </h2>

          </div>

          {!loading && (
            <p className="text-sm font-semibold text-gray-400">
              {filteredJobs.length}{" "}
              {filteredJobs.length === 1 ? "job" : "jobs"} found
            </p>
          )}

        </div>

        {/* Loading */}

        {loading && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-[330px] animate-pulse rounded-3xl border border-gray-100 bg-white"
              />
            ))}

          </div>
        )}

        {/* Job Cards */}

        {!loading && filteredJobs.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {filteredJobs.map((job, index) => {

              const title =
                job.role || job.jobTitle || "Untitled Job";

              const type =
                job.type || job.jobType || "Full Time";

              return (
                <motion.div
                  key={job._id || job.id || `${title}-${index}`}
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
                    amount: 0.1,
                  }}
                  whileHover={{
                    y: -7,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.05,
                  }}
                  className="group"
                >

                  <Link
                    to={`/job/${job._id || job.id}`}
                    className="relative block h-full overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-100/30"
                  >

                    <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-indigo-100 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100" />

                    <div className="relative">

                      <div className="flex items-start justify-between">

                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                          <BriefcaseBusiness size={21} />
                        </div>

                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition group-hover:bg-indigo-50 group-hover:text-indigo-600">
                          <ArrowUpRight size={17} />
                        </div>

                      </div>

                      <div className="mt-6">

                        <p className="text-xs font-bold text-indigo-600">
                          {job.company || "Company"}
                        </p>

                        <h3 className="mt-2 line-clamp-2 min-h-[56px] text-lg font-black tracking-tight text-gray-900">
                          {title}
                        </h3>

                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">

                        <span className="flex items-center gap-1.5 rounded-full bg-gray-50 px-3 py-1.5 text-[10px] font-semibold text-gray-500">
                          <MapPin size={12} />
                          {job.location || "Remote"}
                        </span>

                        <span className="flex items-center gap-1.5 rounded-full bg-gray-50 px-3 py-1.5 text-[10px] font-semibold text-gray-500">
                          <Clock3 size={12} />
                          {type}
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

                        <span className="text-xs font-bold text-gray-400 transition group-hover:text-indigo-600">
                          View details
                        </span>

                      </div>

                    </div>

                  </Link>

                </motion.div>
              );
            })}

          </div>
        )}

        {/* No Jobs */}

        {!loading && filteredJobs.length === 0 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="rounded-3xl border border-dashed border-gray-200 bg-white px-6 py-20 text-center"
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
              <BriefcaseBusiness size={26} />
            </div>

            <h3 className="mt-5 text-xl font-black text-gray-900">
              No jobs found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-400">
              We couldn't find any jobs matching your search. Try changing
              your search or filters.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setJobType("All");
                setLocation("All");
              }}
              className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-indigo-700"
            >
              Clear filters
            </button>

          </motion.div>
        )}

      </div>

    </section>
  );
};

export default Jobs;

