import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";
import ThemeToggle from "@/components/ThemeToggle";
import SkipToMain from "@/components/SkipToMain";

const InstitutionCourse = () => {
  const [formData, setFormData] = useState({
    courseName: "",
    description: "",
    category: "",
    difficulty: "Beginner",
    duration: "",
    mode: "Online",
    link: "",
    price: "",
  });

  const [submissionNotice, setSubmissionNotice] = useState("");
  const [focused, setFocused] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionNotice("Course submissions are not connected to the backend yet. Nothing has been sent or saved.");
  };

  const itCategories = [
    "Web Development",
    "Mobile App Development",
    "Data Science",
    "Machine Learning",
    "Artificial Intelligence",
    "Cybersecurity",
    "Cloud Computing",
    "DevOps",
    "UI/UX Design",
    "Blockchain",
    "Game Development",
    "AR/VR",
    "Digital Marketing",
    "IT Project Management",
    "Computer Networking",
    "Database Administration",
    "Software Testing",
    "Embedded Systems",
  ];

  const priceOptions = [
    "No Cost",
    "Below ₹1,000",
    "₹1,000 - ₹5,000",
    "₹5,000 - ₹10,000",
    "₹10,000 - ₹50,000",
    "₹50,000 - ₹1 Lakh",
    "₹1 Lakh - ₹5 Lakhs",
    "₹5 Lakhs - ₹10 Lakhs",
    "₹10 Lakhs - ₹20 Lakhs",
    "₹20 Lakhs or above",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SkipToMain />
      {/* Header */}
      <header className="flex justify-between items-center px-4 border-b border-border bg-card">
        <div className="flex items-center space-x-2">
          <img src={Logo} alt="" width="56" height="56" className="w-14 h-14 rounded" />
          <span className="text-xl font-extrabold">DreamRoute</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/dashboard" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
            Back to Dashboard
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" tabIndex="-1" className="flex-grow p-6 flex justify-center items-center">
        <div className="w-full max-w-2xl bg-card rounded-xl p-4 border border-border shadow-sm">
          <h1 className="text-2xl font-bold text-center">Request to Add a Course</h1>
          <p className="text-center text-sm text-muted-foreground mb-1">
            Course submission is not connected to the service yet. This form does not save or send course details.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Course Name */}
            <div>
              <label htmlFor="course-name" className="text-sm block mb-1">Course Name</label>
              <input
                id="course-name"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                onFocus={() => setFocused("courseName")}
                onBlur={() => setFocused("")}
                placeholder="e.g. Full Stack Web Development"
                required
                className={`w-full px-4 py-2 rounded-lg border bg-background placeholder:text-muted-foreground text-foreground transition-colors ${
                  focused === "courseName"
                    ? "border-ring"
                    : "border-input hover:border-ring"
                }`}
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="course-description" className="text-sm block mb-1">Course Description</label>
              <textarea
                id="course-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                onFocus={() => setFocused("description")}
                onBlur={() => setFocused("")}
                placeholder="Explain what this course covers"
                required
                className={`w-full px-4 py-2 rounded-lg border bg-background placeholder:text-muted-foreground text-foreground h-20 resize-none transition-colors ${
                  focused === "description"
                    ? "border-ring"
                    : "border-input hover:border-ring"
                }`}
              />
            </div>

            {/* Category + Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="course-category" className="text-sm block mb-1">Category</label>
                <select
                  id="course-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"


                >
                  <option value="" disabled hidden>Select Category</option>
                  {itCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="course-price" className="text-sm block mb-1">Price</label>
                <select
                  id="course-price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

                >
                  <option value="">Select Price</option>
                  {priceOptions.map((price) => (
                    <option key={price} value={price}>
                      {price}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Difficulty + Duration + Mode */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="course-difficulty" className="text-sm block mb-1">Difficulty</label>
                <select
                  id="course-difficulty"
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>

              <div>
                <label htmlFor="course-duration" className="text-sm block mb-1">Duration</label>
                <input
                  id="course-duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g. 6 weeks"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

                />
              </div>

              <div>
                <label htmlFor="course-mode" className="text-sm block mb-1">Mode</label>
                <select
                  id="course-mode"
                  name="mode"
                  value={formData.mode}
                  onChange={handleChange}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

                >
                  <option>Online</option>
                  <option>Offline</option>
                  <option>Hybrid</option>
                </select>
              </div>
            </div>

            {/* Course Link (optional) */}
            <div>
              <label htmlFor="course-link" className="text-sm block mb-1">Course Link (optional)</label>
              <input
                id="course-link"
                name="link"
                type="url"
                value={formData.link}
                onChange={handleChange}
                placeholder="https://example.com/course"
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full min-h-11 rounded-md bg-primary text-primary-foreground font-semibold transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Preview Course Details
            </button>

            {submissionNotice && (
              <p role="status" className="mt-2 text-center text-warning">
                {submissionNotice}
              </p>
            )}
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-muted-foreground py-4 text-sm border-t border-border bg-card">
        © {new Date().getFullYear()} DreamRoute
      </footer>
    </div>
  );
};

export default InstitutionCourse;
