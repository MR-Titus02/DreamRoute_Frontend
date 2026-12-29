import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";
import ThemeToggle from "@/components/ThemeToggle";
import SkipToMain from "@/components/SkipToMain";

const institutions = ["DreamRoute Academy", "CodeHub Institute", "SkillForge"];
const courses = ["Fullstack Web Dev", "AI Career Pathing", "Cybersecurity Essentials"];

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    type: "institution",
    target: "",
    rating: 0,
    message: "",
  });
  const [focusedField, setFocusedField] = useState("");
  const [submissionNotice, setSubmissionNotice] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value, target: "" });
  };

  const handleRating = (value) => {
    setFormData({ ...formData, rating: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionNotice("Feedback is not connected to a submission service yet. Nothing has been sent or saved.");
  };

  const options = formData.type === "institution" ? institutions : courses;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <SkipToMain />
      {/* Header */}
      <header className="flex justify-between items-center px-4 py-2 border-b border-border bg-card">
        <div className="flex items-center space-x-2">
          <img src={Logo} alt="" width="56" height="56" className="w-14 h-14 rounded-lg" />
          <span className="text-xl font-extrabold">DreamRoute</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/dashboard"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" tabIndex="-1" className="flex-grow px-4 py-8 flex items-center justify-center">
        <div className="w-full max-w-2xl bg-card border border-border rounded-xl shadow-sm p-6">
          <h1 className="text-2xl font-bold text-center mb-4">Leave Your Feedback</h1>
          <p className="text-sm text-center text-muted-foreground mb-6">
            Help us improve by rating your experience
          </p>
          <p className="mb-5 rounded-lg border border-border bg-muted p-3 text-sm text-muted-foreground">
            This form is a preview. The institution and course options are sample data; feedback is not sent or saved.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label htmlFor="feedback-name" className="block text-sm mb-1">Your Name</label>
              <input
                id="feedback-name"
                type="text"
                name="name"
                autoComplete="name"
                value={formData.name}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border bg-background placeholder:text-muted-foreground text-foreground transition-colors ${
                  focusedField === "name"
                    ? "border-ring"
                    : "border-input hover:border-ring"
                }`}
                placeholder="Enter your name"
                required
              />
            </div>

            {/* Type Selection */}
            <div>
              <label htmlFor="feedback-type" className="block text-sm mb-1">Feedback For</label>
              <select
                id="feedback-type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground"
              >
                <option value="institution">Institution</option>
                <option value="course">Course</option>
              </select>
            </div>

            {/* Target Dropdown */}
            <div>
              <label htmlFor="feedback-target" className="block text-sm mb-1">
                {formData.type === "institution" ? "Institution" : "Course"} Name
              </label>
              <select
                id="feedback-target"
                name="target"
                value={formData.target}
                onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                required
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground"
              >
                <option value="">-- Select --</option>
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Star Rating */}
            <div>
              <p id="feedback-rating-label" className="mb-1 text-sm">Your Rating</p>
              <div className="flex gap-1" role="group" aria-labelledby="feedback-rating-label">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
                    aria-pressed={formData.rating === star}
                    className={`rounded p-1 text-2xl transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      formData.rating >= star ? "text-warning" : "text-muted-foreground"
                    }`}
                    onClick={() => handleRating(star)}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="feedback-message" className="block text-sm mb-1">Your Message</label>
              <textarea
                id="feedback-message"
                name="message"
                value={formData.message}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border bg-background placeholder:text-muted-foreground text-foreground h-28 resize-none transition-colors ${
                  focusedField === "message"
                    ? "border-ring"
                    : "border-input hover:border-ring"
                }`}
                placeholder="Write your feedback…"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full min-h-11 rounded-md bg-primary text-primary-foreground font-semibold transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Preview Feedback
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
}

export default Feedback;
