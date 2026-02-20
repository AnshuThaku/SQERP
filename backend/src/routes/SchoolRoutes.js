const express = require('express');
const router = express.Router();
const { createSchool } = require('../controllers/SchoolController');

// Route to create a new school
router.post('/create', createSchool);

module.exports = router;