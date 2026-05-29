import { useState } from "react";
import "./JobApplicationForm.css";

const initialState = {
  fullName: "",
  email: "",
  phone: "",
  dob: "",
  qualification: "",
  course: "",
  university: "",
  experience: "",
  company: "",
  skills: "",
  linkedin: "",
  portfolio: "",
  about: "",
};

function JobApplicationForm() {
  const [formData, setFormData] = useState(initialState);

  const [resume, setResume] = useState(null);

  const [errors, setErrors] = useState({});

  const [successMessage, setSuccessMessage] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle File Upload
  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  // Validation
  const validateForm = () => {
    let newErrors = {};

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Phone
    const phonePattern = /^[0-9]{10}$/;

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!phonePattern.test(formData.phone)) {
      newErrors.phone = "Phone number must contain 10 digits";
    }

    // Qualification
    if (!formData.qualification) {
      newErrors.qualification = "Please select qualification";
    }

    // Course
    if (!formData.course.trim()) {
      newErrors.course = "Course name is required";
    }

    // Resume
    if (!resume) {
      newErrors.resume = "Please upload resume";
    }

    return newErrors;
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    // If errors exist
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      // Data WILL NOT RESET
      return;
    }

    // Success
    setSuccessMessage("Registration Done Successfully!");

    console.log("Submitted Data:", formData);

    // Clear Errors
    setErrors({});

    // Reset Form AFTER Success
    setTimeout(() => {
      setFormData(initialState);
      setResume(null);
      setSuccessMessage("");
    }, 3000);
  };

  return (
    <div className="container py-5">

      <div className="form-container">

        <div className="text-center mb-5">
          <h1 className="main-title">
            Job Application Form
          </h1>

          <p className="sub-title">
            Fill all details carefully
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="alert alert-success text-center">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Personal Information */}
          <div className="section-card">

            <h3 className="section-title">
              Personal Information
            </h3>

            <div className="row">

              {/* Full Name */}
              <div className="col-md-6 mb-4">

                <label className="form-label">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`form-control ${
                    errors.fullName ? "input-error" : ""
                  }`}
                />

                {errors.fullName && (
                  <small className="error-text">
                    {errors.fullName}
                  </small>
                )}

              </div>

              {/* Email */}
              <div className="col-md-6 mb-4">

                <label className="form-label">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control ${
                    errors.email ? "input-error" : ""
                  }`}
                />

                {errors.email && (
                  <small className="error-text">
                    {errors.email}
                  </small>
                )}

              </div>

            </div>

            <div className="row">

              {/* Phone */}
              <div className="col-md-6 mb-4">

                <label className="form-label">
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`form-control ${
                    errors.phone ? "input-error" : ""
                  }`}
                />

                {errors.phone && (
                  <small className="error-text">
                    {errors.phone}
                  </small>
                )}

              </div>

              {/* DOB */}
              <div className="col-md-6 mb-4">

                <label className="form-label">
                  Date of Birth
                </label>

                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="form-control"
                />

              </div>

            </div>

          </div>

          {/* Education Section */}
          <div className="section-card">

            <h3 className="section-title">
              Education Information
            </h3>

            <div className="row">

              {/* Qualification */}
              <div className="col-md-4 mb-4">

                <label className="form-label">
                  Highest Qualification
                </label>

                <select
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  className={`form-select ${
                    errors.qualification ? "input-error" : ""
                  }`}
                >
                  <option value="">
                    Select Qualification
                  </option>

                  <option>B.Tech</option>
                  <option>M.Tech</option>
                  <option>BCA</option>
                  <option>MCA</option>
                  <option>B.Sc</option>
                </select>

                {errors.qualification && (
                  <small className="error-text">
                    {errors.qualification}
                  </small>
                )}

              </div>

              {/* Course */}
              <div className="col-md-4 mb-4">

                <label className="form-label">
                  Course
                </label>

                <input
                  type="text"
                  name="course"
                  placeholder="Enter course name"
                  value={formData.course}
                  onChange={handleChange}
                  className={`form-control ${
                    errors.course ? "input-error" : ""
                  }`}
                />

                {errors.course && (
                  <small className="error-text">
                    {errors.course}
                  </small>
                )}

              </div>

              {/* University */}
              <div className="col-md-4 mb-4">

                <label className="form-label">
                  University / College
                </label>

                <input
                  type="text"
                  name="university"
                  placeholder="Enter university"
                  value={formData.university}
                  onChange={handleChange}
                  className="form-control"
                />

              </div>

            </div>

          </div>

          {/* Resume Upload */}
          <div className="section-card">

            <h3 className="section-title">
              Resume Upload
            </h3>

            <input
              type="file"
              onChange={handleFileChange}
              className={`form-control ${
                errors.resume ? "input-error" : ""
              }`}
            />

            {errors.resume && (
              <small className="error-text">
                {errors.resume}
              </small>
            )}

          </div>

          {/* Submit Button */}
          <div className="text-center mt-5">

            <button
              type="submit"
              className="btn btn-primary submit-btn"
            >
              Submit Application
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default JobApplicationForm;