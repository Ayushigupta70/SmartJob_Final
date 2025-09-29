import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { applyJob, getAppliedJobs } from "../features/jobs/JobSlice";

const JobCard = ({ job }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { appliedJobs } = useSelector((state) => state.jobs);

  const [applied, setApplied] = useState(false);

  // ✅ check if this job is already applied
  useEffect(() => {
    if (appliedJobs.some((appliedJob) => appliedJob.jobId === job._id)) {
      setApplied(true);
    }
  }, [appliedJobs, job._id]);

  const handleApply = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await dispatch(applyJob(job._id)).unwrap(); // call backend
      setApplied(true);
      alert(`Applied for ${job.jobTitle} at ${job.company}`);
      dispatch(getAppliedJobs()); // refresh applied jobs list
    } catch (err) {
      console.error("Apply failed:", err);
      alert(err || "Failed to apply for job");
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{job.jobTitle}</Typography>
        <Typography color="text.secondary">{job.company}</Typography>
        <Typography variant="body2" sx={{ my: 1 }}>
          {job.jobDescription}
        </Typography>
        <Typography variant="body2" sx={{ my: 1 }}>
          {job.skill}
        </Typography>
        <Typography variant="body2" sx={{ my: 1 }}>
          {job.experienceLevel}
        </Typography>
        <Typography variant="caption" display="block">
          Posted on {job.postingDate}
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Button
            variant="contained"
            color={applied ? "success" : "primary"}
            onClick={handleApply}
            disabled={applied}
          >
            {applied ? "Applied" : "Apply"}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default JobCard;
