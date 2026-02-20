const Company = require("../models/companyModel");

exports.registerCompany = async (req, res) => {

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

      certificate: req.file
        ? {
            fileName: req.file.filename,
            filePath: req.file.path
          }
        : null

    });

    await company.save();

    res.status(201).json({

      message: "Company Registered Successfully",
      company

    });

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};
