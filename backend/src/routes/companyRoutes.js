const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

const {

  registerCompany

} = require("../controllers/companyController");



router.post(

  "/register",

  upload.single("certificate"),

  registerCompany

);

module.exports = router;
