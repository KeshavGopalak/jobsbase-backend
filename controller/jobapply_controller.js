import Apply from "../models/jobapply_model.js";
import Jobs from "../models/job_models.js";
import Notification from "../models/notification_model.js";
import User from "../models/user_model.js";
const jobApply = async (req, res) => {
    try {
        const { 
            jobID, 
            busiID, 
            name, 
            email, 
            number, 
            degree, 
            fos, 
            school, 
            from, 
            to, 
            skills, 
            description 
        } = req.body;
        console.log(req.body)
        if (!jobID || !busiID || !name || !email || !number || !degree || !fos || !school || !from || !to || !skills || !description) {
            return res.status(400).json({ error: "all fields are required" })
        }
        const newJob = new Apply({
            jobID, busiID, name, email, number, degree, fos, school, from, to, skills, description
        });
        await newJob.save();
        res.status(201).json({message: "job applied successfully"})
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
          message: "faikled to submoot the data", error: error.message
        })
    
      }
}

const applyForJob = async (req, res) => {
    const { id } = req.params;
    const { name, email, phone, degree, fieldOfStudy, school, fromYear, toYear, skills, description } = req.body;

    try {
        if (!id || !name || !email || !phone || !degree || !fieldOfStudy || !school || !fromYear || !toYear || !skills || !description) {
            return res.status(400).json({ error: "All application fields are required" });
        }
        const normalizedEmail = email.trim().toLowerCase();
        const linkedUser = req.body.userId || (await User.findOne({ email: normalizedEmail }))?._id;
        const application = new Apply({
            jobID: id,
            userId: linkedUser ? String(linkedUser) : undefined,
            name,
            email: normalizedEmail,
            phone,
            degree,
            fieldOfStudy,
            school,
            fromYear,
            toYear,
            skills,
            description
        });

        await application.save();
        const job = await Jobs.findById(id);
        if (job?.name) await Notification.create({ recipientId: job.name, title: "New job application", message: `${name} applied for ${job.title}.`, type: "application", link: `/business/manage-applicants/${id}` });
        if (linkedUser) await Notification.create({ recipientId: String(linkedUser), title: "Application submitted", message: `Your application for ${job?.title || "this job"} was submitted.`, type: "application" });
        res.status(201).json({ message: "Application submitted successfully", application });
    } catch (error) {
        console.error("Error applying for job:", error);
        res.status(500).json({ message: "Failed to apply for job" });
    }
}

export default {
    jobApply,
    applyForJob
};