import express from "express";

export const router = express.Router();
import user_controller from "../controller/user_controller.js";
import job_controller from "../controller/job_controlller.js";
import user_profile from "../controller/userprofile_controller.js";
import jobapply_controller from "../controller/jobapply_controller.js";
import { findOrCreateContact, getContacts, getThread, getUserbyId } from "../controller/chat_controller.js";
import { listBusinesses, toggleFollow, getFollowing } from "../controller/community_controller.js";
import { getNotifications, markNotificationRead, markAllNotificationsRead } from "../controller/notification_controller.js";
import { createContent, listApprovedContent, listPendingContent, moderateContent } from "../controller/content_controller.js";
import { getDashboard, getReports, createReport } from "../controller/admin_controller.js";
import { authenticate, requireRole } from "../auth.js";



router.post("/indregi",user_controller.regi)
router.post("/busyregi",user_controller.busyRegi)
router.post("/login", user_controller.UserLogin)
router.post("/busilogin", user_controller.busilogin)
router.post("/userprofile", user_profile.userprofile)
router.get("/getuserprofile", user_profile.getUserProfile)
router.post("/jobregi", job_controller.jobRegi)
router.put("/jobregi/:id", job_controller.updateJob)
router.delete("/jobregi/:id", job_controller.handleDeleteJob);
router.post("/find-create-contact", authenticate, findOrCreateContact);
router.get("/getcontacts/:userId", authenticate, getContacts);
router.get("/thread", authenticate, getThread);
router.get("/user/:id", getUserbyId);





router.get("/jobs_business/:id", job_controller.giveJob);
router.get("/jobs", job_controller.getJobs);
router.get("/jobs/:id", job_controller.getJobById);
router.post("/apply/:id", jobapply_controller.applyForJob);
router.get("/businesses", listBusinesses);
router.post("/follow", toggleFollow);
router.get("/following/:userId", getFollowing);
router.get("/notifications/:userId", getNotifications);
router.patch("/notifications/:id/read", markNotificationRead);
router.patch("/notifications/:userId/read-all", markAllNotificationsRead);
router.post("/content", createContent);
router.get("/content", listApprovedContent);
router.get("/admin/content", authenticate, requireRole("admin"), listPendingContent);
router.patch("/admin/content/:id", authenticate, requireRole("admin"), moderateContent);
router.get("/admin/dashboard", authenticate, requireRole("admin"), getDashboard);
router.get("/admin/reports", authenticate, requireRole("admin"), getReports);
router.post("/reports", createReport);

router.get("/", (req, res) => {
    res.status(200).json({ message: "SERVER WORKING" });
  });
