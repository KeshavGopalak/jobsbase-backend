import Apply from "../models/jobapply_model.js";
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
        const application = new Apply({
            jobID: id,
            name,
            email,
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
        res.status(201).json({ message: "Application submitted successfully" });
    } catch (error) {
        console.error("Error applying for job:", error);
        res.status(500).json({ message: "Failed to apply for job", error: error.message });
    }
}

export default {
    jobApply,
    applyForJob
};