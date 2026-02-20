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
  from: `"Highline SchoolERP Support" <${process.env.EMAIL_USER}>`,
  to: personEmail,
  subject: "Welcome to H – Your Account Credentials",
  html: `
  <div style="font-family: Arial, sans-serif; padding:10px">
    <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:10px;overflow:hidden">

      <div style="background:#0d6efd;color:#fff;padding:15px;text-align:center">
        <h2>Highline ERP</h2>
        <p>Enterprise Resource Platform</p>
      </div>

      <div style="padding:25px;color:#333">

        <p>Dear <strong>${personName}</strong>,</p>

        <p>
          Welcome to <strong>Highline SchoolERP</strong>. Your company has been successfully registered on our platform.
        </p>

        <p>Please find your temporary login credentials below:</p>

        <div style="background:#f1f3f6;padding:15px;border-radius:6px;margin:15px 0">
          <p><strong>Email:</strong> ${personEmail}</p>
          <p><strong>Temporary Password:</strong> ${tempPassword}</p>
        </div>

        <p>
          For security reasons, you will be prompted to change your password on your first login.
        </p>

        <p>
          If you did not request this registration, please contact our support team immediately.
        </p>

        <p style="margin-top:30px">
          Best Regards,<br/>
          <strong>Highline SchoolERP Support Team</strong>
        </p>

      </div>

      <div style="background:#f5f7fa;text-align:center;padding:15px;font-size:12px;color:#777">
        © ${new Date().getFullYear()} Highline SchoolERP. All Rights Reserved.<br/>
        This is an automated email. Please do not reply.
      </div>

    </div>
  </div>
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

    const { email, password } = req.body;

    const company = await Company.findOne({
      "contactPerson.personEmail": email
    });


    if (!company) {
      return res.status(400).json({ message: "Email not found" });
    }

    

    if (!company.password) {
      return res.status(400).json({ message: "Password missing in DB" });
    }

    const match = await bcrypt.compare(password, company.password);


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
      message: "Login successful",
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