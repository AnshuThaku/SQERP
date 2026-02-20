const mongoose = require("mongoose");

const schoolSchema = new mongoose.Schema({
  companyId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Company", 
    required: true 
  },
  schoolid: { type: String, required: true, unique: true },
  schoolname: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { 
    BuildingNo: String,
    BuildingName: String,
    locality: String,
    street: String,
    city: String,
    state: String,
    country: String,
    pincode: String
   },
  max_class: { type: Number, default: 12 },
  session_type: { 
    type: String, 
    enum: ['Annual', 'Semester'], 
    default: 'Annual' 
  },
  plan_id: String,   
  valid_till: Date,  
  status: { 
    type: String, 
    default: 'active' 
  }
}, { timestamps: true });

module.exports = mongoose.model("School", schoolSchema);