import Jobs from "../models/job_models.js";
import Apply from "../models/jobapply_model.js";
import User from "../models/user_model.js";
const jobRegi = async (req, res) => {
    try {
        const { title, name, location, description, skills, salary } = req.body;
        console.log(req.body)
        if (!title || !name || !location || !description || !skills) {
            return res.status(400).json({ error: "all fields are required" })
        }
        const newJob = new Jobs({
            title, name, location, description, skills, salary
        });
        await newJob.save();
        res.status(201).json({message: "job registered successfully"})
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
          message: "faikled to submoot the data", error: error.message
        })
    
      }
}

const getJobs = async (req, res) => {
    try {
        const filter = req.query.businessId ? { name: req.query.businessId } : {};
        const jobs = await Jobs.find(filter).sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "failed to retrieve jobs", error: error.message
        });
    }
};

const getJobById = async (req, res) => {
    const { id } = req.params;
    try {
        const job = await Jobs.findById(id);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }
        res.status(200).json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "failed to retrieve job", error: error.message
        });
    }
};

const giveJob = async (req, res) => {
    const { id } = req.params;
    try {
        const job = await Jobs.findById(id);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }
        // Fetch applicants for this job
        const applicants = await Apply.find({ jobID: id });
        await Promise.all(applicants.filter((applicant) => !applicant.userId).map(async (applicant) => {
            const user = await User.findOne({ email: applicant.email?.trim().toLowerCase() });
            if (user) {
                applicant.userId = String(user._id);
                await applicant.save();
            }
        }));
        res.status(200).json({
            job,
            applicants: applicants.map((applicant) => applicant.toObject())
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "failed to retrieve job", error: error.message
        });
    }
};

// ...existing code...

// Controller to update a job by ID (PUT request)
const updateJob = async (req, res) => {
    const { id } = req.params;
    const { title, name, location, description, skills, salary } = req.body;
    try {
        const updatedJob = await Jobs.findByIdAndUpdate(
            id,
            { title, name, location, description, skills, salary },
            { new: true, runValidators: true }
        );
        if (!updatedJob) {
            return res.status(404).json({ message: "Job not found" });
        }
        res.status(200).json({ message: "Job updated successfully", job: updatedJob });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update job", error: error.message });
    }
};

const handleDeleteJob = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedJob = await Jobs.findByIdAndDelete(id);
        if (!deletedJob) {
            return res.status(404).json({ message: "Job not found" });
        }
        res.status(200).json({ message: "Job deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to delete job", error: error.message });
    }
};

// Add updateJob to exports
export default { jobRegi, getJobs, getJobById, giveJob, updateJob, handleDeleteJob };