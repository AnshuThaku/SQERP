const express = require("express");
const router = express.Router();

const upload = require("../config/multer");

const companyController = require("../controllers/companyController");

router.post(
  "/register",
  upload.single("certificate"),
  companyController.registerCompany
);

router.post("/login", companyController.loginCompany);

router.post("/update-password", companyController.updatePassword);

module.exports = router;