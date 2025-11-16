// backend/src/controllers/adminController.js
import User from "../models/User.js"; // matches User.js
import Complaint from "../models/complain.js";

/**
 * Admin dashboard summary
 * GET /api/admin/dashboard
 * Returns basic counts as JSON
 */
export const getDashboard = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const complaintCount = await Complaint.countDocuments();
    res.json({ userCount, complaintCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Delete a user (admin)
 * DELETE /api/admin/users/:id
 */
export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Create announcement (simple stub)
 * POST /api/admin/announcement
 * You can later persist to DB if you add an Announcement model
 */
export const createAnnouncement = async (req, res) => {
  try {
    const { title, content } = req.body;
    // quick validation
    if (!title || !content) return res.status(400).json({ message: "Title and content required" });

    // TODO: persist announcement to DB (if Announcement model added)
    // For now return success
    res.status(201).json({ message: "Announcement created (not persisted)", announcement: { title, content } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
