 const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const studentProfile = require('../controllers/studentProfileController');
const companyProfile = require('../controllers/companyProfileController');

console.log('✅ profileRoutes loaded!');

// All routes require authentication
router.use(auth);

// Student profile routes
router.get('/student', studentProfile.getStudentProfile);
router.put('/student', studentProfile.updateStudentProfile);

// Company profile routes
router.get('/company', companyProfile.getCompanyProfile);
router.put('/company', companyProfile.updateCompanyProfile);

// Public company profile (no auth needed? Let's keep auth for now)
router.get('/company/:companyId', companyProfile.getPublicCompanyProfile);

module.exports = router;