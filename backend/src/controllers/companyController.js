const Company = require("../models/companyModel");
const bcrypt = require("bcryptjs");
const generatePassword = require("../utils/generatePassword");
const transporter = require("../config/email");

const registerCompany = async (req, res) => {
  try {

    const {
      companyName,
      country,
      state,
      city,
      pincode,
      personName,
      personEmail,
      position,
      mob,
      companyEmail,
      companyMobile,
      planId
    } = req.body;

    const tempPassword = generatePassword();
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    const company = new Company({
      companyName,

      address: {
        country: JSON.parse(country),
        state: JSON.parse(state),
        city: JSON.parse(city),
        pincode
      },

      contactPerson: {
        personName,
        personEmail,
        position,
        mob
      },

      companyEmail,
      companyMobile,
      planId,

      password: hashedPassword,
      firstLogin: 0,

      certificate: req.file
        ? {
            fileName: req.file.filename,
            filePath: req.file.path
          }
        : null
    });

    await company.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: personEmail,
      subject: "Welcome to SQERP",
      html: `
        <h2>Hello ${personName}</h2>
        <p>Email: ${personEmail}</p>
        <p>Password: ${tempPassword}</p>
      `
    });

    res.json({ message: "Registered + Email Sent" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

const loginCompany = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { email, password } = req.body;

    const company = await Company.findOne({
      "contactPerson.personEmail": email
    });

    console.log("COMPANY:", company);

    if (!company) {
      return res.status(400).json({ message: "Email not found" });
    }

    console.log("DB PASSWORD:", company.password);
    console.log("USER PASSWORD:", password);

    if (!company.password) {
      return res.status(400).json({ message: "Password missing in DB" });
    }

    const match = await bcrypt.compare(password, company.password);

    console.log("MATCH:", match);

    if (!match) {
      return res.status(400).json({ message: "Wrong password" });
    }

    if (company.firstLogin === 0) {
      return res.json({
        firstLogin: true,
        companyId: company._id
      });
    }

    res.json({
      firstLogin: false,
      message: "Login successful"
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

const updatePassword = async (req, res) => {
  try {
    const { companyId, newPassword } = req.body;

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await Company.findByIdAndUpdate(companyId, {
      password: hashedPassword,
      firstLogin: 1   
    });

    res.json({ message: "Password updated" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  registerCompany,
  loginCompany,
  updatePassword
};