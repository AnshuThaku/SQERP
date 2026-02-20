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
  
  // Subscription Fields
  planId: String,        // e.g., "Pro"
  activatedAt: Date,     // The date the company registered
  validTill: Date,       // The expiry date
  status: { 
    type: String, 
    enum: ['active', 'expired', 'inactive'], 
    default: 'active' 
  },

  password: { type: String },
  firstLogin: { type: Number, default: 0 },
  certificate: { fileName: String, filePath: String }
}, { timestamps: true });

module.exports = mongoose.model("Company", companySchema);