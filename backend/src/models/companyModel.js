const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({

  companyName: {
    type: String,
    required: true
  },

  address: {
    country: Object,
    state: Object,
    city: Object,
    pincode: String
  },

  contactPerson: {
    personName: String,
    personEmail: String,
    position: String,
    mob: String
  },

  companyEmail: String,

  companyMobile: String,

  planId: String,

  certificate: {
    fileName: String,
    filePath: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Company", companySchema);
