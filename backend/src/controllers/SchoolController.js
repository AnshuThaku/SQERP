const School = require("../models/schoolModel");
const Company = require("../models/companyModel");

const createSchool = async (req, res) => {
  try {
    const { 
      companyId, schoolid, schoolname, email, 
      phone, address, max_class, session_type 
    } = req.body;

    // 1. Fetch the Parent Company to get Subscription info
    const parentCompany = await Company.findById(companyId);
    if (!parentCompany) {
      return res.status(404).json({ message: "Parent Company not found" });
    }

    // 2. Map Company details to the School
    const newSchool = new School({
      companyId: parentCompany._id,
      schoolid,
      schoolname,
      email,
      phone,
      address,
      max_class,
      session_type,
      plan_id,
      valid_till,
      status,
    });

    await newSchool.save();

    res.status(201).json({ 
      message: "School created successfully", 
      school: newSchool 
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
module.exports = {
  createSchool
};