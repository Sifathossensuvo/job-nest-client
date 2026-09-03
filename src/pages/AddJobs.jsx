
import React, { useState } from "react";
import Swal from "sweetalert2";

const AddJobs = () => {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    type: "",
    salary: "",
    description: "",
    requirements: "",
    deadline: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Job Added Successfully!",
          text: "Your job has been added successfully.",
          confirmButtonText: "Okay",
          confirmButtonColor: "#4f46e5",
          background: "#ffffff",
          color: "#111827",
        });

        setFormData({
          company: "",
          role: "",
          location: "",
          type: "",
          salary: "",
          description: "",
          requirements: "",
          deadline: "",
        });

        console.log("Saved Job:", data);
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed!",
          text: data.message || "Something went wrong.",
          confirmButtonColor: "#dc2626",
        });
      }
    } catch (error) {
      console.error("Error adding job:", error);

      Swal.fire({
        icon: "error",
        title: "Server Error!",
        text: "Could not connect to the server.",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 px-5 py-16 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-indigo-600">
            Post an opportunity
          </p>

          <h1 className="text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">
            Add a new
            <span className="text-indigo-600"> job.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500">
            Create a job opportunity and provide all the important details
            candidates need to know.
          </p>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-gray-200/50">

          {/* Top */}
          <div className="border-b border-gray-100 px-6 py-6 sm:px-8">
            <h2 className="text-xl font-black text-gray-900">
              Job information
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Fill in the details below to create your job listing.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8">

            {/* Basic Information */}
            <div>
              <h3 className="mb-5 text-sm font-black uppercase tracking-wider text-gray-900">
                Basic information
              </h3>

              <div className="grid gap-5 md:grid-cols-2">

                {/* Company */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Company name
                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Google"
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Job title
                  </label>

                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="e.g. Frontend Developer"
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Dhaka, Bangladesh"
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </div>

                {/* Job Type */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Job type
                  </label>

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium text-gray-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  >
                    <option value="">Select job type</option>
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                {/* Salary */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Monthly salary
                  </label>

                  <input
                    type="text"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="e.g. 40,000 - 70,000"
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </div>

                {/* Deadline */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Application deadline
                  </label>

                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </div>

              </div>
            </div>

            {/* Description */}
            <div className="mt-10">
              <h3 className="mb-5 text-sm font-black uppercase tracking-wider text-gray-900">
                Job details
              </h3>

              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Job description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the role, responsibilities and what the candidate will be working on..."
                  required
                  rows="6"
                  className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Requirements */}
            <div className="mt-6">
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Requirements
              </label>

              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                placeholder="e.g. React, JavaScript, Tailwind CSS, Git..."
                required
                rows="5"
                className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            {/* Submit */}
            <div className="mt-10 flex flex-col-reverse gap-3 border-t border-gray-100 pt-7 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() =>
                  setFormData({
                    company: "",
                    role: "",
                    location: "",
                    type: "",
                    salary: "",
                    description: "",
                    requirements: "",
                    deadline: "",
                  })
                }
                className="rounded-2xl border border-gray-200 px-6 py-3.5 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
              >
                Clear form
              </button>

              <button
                type="submit"
                className="rounded-2xl bg-indigo-600 px-7 py-3.5 text-sm font-black text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl"
              >
                Add Job
              </button>

            </div>

          </form>
        </div>
      </div>
    </section>
  );
};

export default AddJobs;

