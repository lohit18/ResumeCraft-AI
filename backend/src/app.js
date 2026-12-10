const express = require("express");
const cors = require("cors");

const app = express();

const resumeRoutes = require("./routes/resumeRoutes");
const jobMatchRoutes = require("./routes/jobMatchRoutes");
const resumeRewriteRoutes = require("./routes/resumeRewriteRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const analyzeResumeRoutes = require("./routes/analyzeResumeRoutes");

const allowedOrigins = [
  "http://localhost:5173",
  "https://atsresumecraftai.netlify.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }   
  }})
);

app.use(express.json());

app.use("/api/resumes", resumeRoutes);
app.use("/api/job-match", jobMatchRoutes);
app.use("/api", resumeRewriteRoutes);
app.use("/api/", interviewRoutes);
app.use("/api",analyzeResumeRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Server Running",
  });
});

module.exports = app;