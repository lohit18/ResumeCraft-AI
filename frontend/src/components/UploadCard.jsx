import { useRef, useState } from "react";
import api from "../services/api";

const DEFAULT_JD = `We are looking for a MERN Stack Developer to join our team.

Responsibilities:
- Build and maintain responsive web applications using React, Node.js, Express and MongoDB
- Design and develop RESTful APIs
- Write clean, reusable and well-tested code
- Collaborate with designers and backend engineers

Requirements:
- 0-2 years of experience with the MERN stack
- Strong knowledge of JavaScript (ES6+), React, Node.js, Express and MongoDB
- Experience with Git, REST APIs and JWT authentication
- Good problem-solving and communication skills`;

const DEFAULT_ROLE = "MERN Stack Developer";

function UploadCard({ setAnalysis }) {

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState(DEFAULT_JD);
  const [role, setRole] = useState(DEFAULT_ROLE);

  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const [error, setError] = useState({});

  const fileInputRef = useRef(null);

  function handleFileChange(event) {
    setFile(event.target.files[0]);
    setError((prev) => ({ ...prev, file: "" }));
  }

  function handleBrowseClick() {
    fileInputRef.current.click();
  }

  function handleDragOver(event) {
    event.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave() {
    setDragActive(false);
  }

  function handleDrop(event) {
    event.preventDefault();

    setDragActive(false);

    const droppedFile = event.dataTransfer.files[0];

    if (
      droppedFile && droppedFile.type === "application/pdf"
    ) {
      setFile(droppedFile);
      setError((prev) => ({ ...prev, file: "" }));
    }else {
      setError((prev) => ({
        ...prev,
        file: "Please upload a valid PDF file."
      }));
    }
  }

  function validate() {
    const newErrors = {};
    if (!file) newErrors.file = "Please upload Resume PDF file.";
    if (!jobDescription.trim()) newErrors.jobDescription = "Please enter the Job Description.";
    if (!role.trim()) newErrors.role = "Please enter the Role.";
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleUpload() {

    if (!validate()) return;

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);
      formData.append("role", role);

      const response = await api.post(
        "/resumes/upload",
        formData
      );

      setAnalysis(response.data.data);

    } catch (error) {

      console.log(error);

      setError({submit: "An error occurred while analyzing the resume. Please try again."});

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-10 text-center transition

        ${dragActive
            ? "border-blue-500 bg-blue-50"
            :error.file
              ? "border-red-500 bg-red-50"
            : "border-gray-300"
          }`}
      >

        <p className="text-6xl">
          📄
        </p>

        <h2 className="text-2xl font-semibold mt-4">
          Upload Resume
        </h2>

        <p className="text-gray-500 mt-3">
          Drag & Drop your PDF here
        </p>

        <p className="my-4 text-gray-400">
          OR
        </p>

        <button
          onClick={handleBrowseClick}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Browse Files
        </button>

        <input
          type="file"
          accept=".pdf"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />

        {file && (

          <div className="mt-6">

            <p className="text-green-600 font-medium">
              ✅ {file.name}
            </p>

          </div>

        )}
        {error.file && (<p className="mt-2 text-red-600 font-medium">{error.file}
        </p>)}
      </div>

      {/* Job Description */}

      <div className="mt-8">

        <label className="block text-lg font-semibold mb-2">
          Job Description
        </label>

        <textarea
          rows="8"
          value={jobDescription}
          onChange={(e) => {setJobDescription(e.target.value);
            setError((prev) => ({ ...prev, jobDescription: "" }))}
          }
          placeholder="Paste the Job Description here..."
          className={`w-full border rounded-lg p-4 focus:outline-none focus:ring-2
            ${error.jobDescription
              ? "border-red-500 focus:ring-red-500"  
              : "focus:ring-blue-500"
            }`}
        />

      </div>
            {error.jobDescription && (
        <p className="mt-2 text-red-600 font-medium">
          {error.jobDescription}
        </p>
      )}
      {/* Role */}

      <div className="mt-6">

        <label className="block text-lg font-semibold mb-2">
          Target Role
        </label>

        <input
          type="text"
          value={role}
          onChange={(e) => {setRole(e.target.value);
            setError((prev) => ({ ...prev, role: "" }))}}
          placeholder="Example: MERN Stack Developer"
           className={`w-full border rounded-lg p-4 focus:outline-none focus:ring-2
            ${error.role
              ? "border-red-500 focus:ring-red-500"   
              : "focus:ring-blue-500"
            }`}
        />
      {error.role && (
        <p className="mt-2 text-red-600 font-medium">
          {error.role}
        </p>
      )}
      </div>

      <button
        onClick={handleUpload}
        disabled={loading}
        className="mt-8 w-full bg-green-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition"
      >

        {loading ? "Analyzing Resume..." : "Analyze Resume"}

      </button>
      {error.submit && (
        <p className="mt-4 text-red-600 font-medium text-center">
          {error.submit}
        </p>)}
    </div>

  );

}

export default UploadCard;