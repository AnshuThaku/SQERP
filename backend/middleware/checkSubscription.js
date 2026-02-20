// middleware/checkSchoolPlan.js
const School = require("../models/schoolModel");

const checkSchoolPlan = async (req, res, next) => {
  try {
    const school = await School.findById(req.schoolId); // Assuming you have schoolId from Auth
    if (!school) return res.status(404).json({ message: "School not found" });

    const now = new Date();
    const expiryDate = new Date(school.valid_till);

    // Calculate days remaining
    const diffTime = expiryDate - now;
    const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Case 1: Already Expired
    if (daysRemaining <= 0) {
      school.status = 'expired';
      await school.save();
      return res.status(403).json({ 
        message: "Plan Expired", 
        expiredAt: school.valid_till 
      });
    }

    // Case 2: Active but check for "Expiring Soon" (e.g., within 7 days)
    req.subscriptionWarning = daysRemaining <= 30 ? daysRemaining : null;

    next();
  } catch (err) {
    res.status(500).json({ message: "Subscription check failed" });
  }
};
module.exports = checkSchoolPlan;