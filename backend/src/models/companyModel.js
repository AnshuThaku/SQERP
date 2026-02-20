const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  companyName: String,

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

  password: {
    type: String
  },

  firstLogin: {
    type: Number,
    default: 0   // 0 = first login required
  },

  certificate: {
    fileName: String,
    filePath: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Company", companySchema);