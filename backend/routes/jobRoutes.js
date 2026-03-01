const express = require('express');
const router = express.Router();
const {
    postJob,
    getAllJobs,
    getJobById,
    getCompanyJobs,
    searchJobs,         // 👈 Import karna zaroori hai
    getJobTypes,        // 👈 Import karna zaroori hai
    getLocations        // 👈 Import karna zaroori hai
} = require('../controllers/jobController');

console.log('✅ jobRoutes loaded!');

// Job routes
router.post('/', postJob);
router.get('/', getAllJobs);
router.get('/search', searchJobs);              // GET /api/jobs/search
router.get('/types', getJobTypes);              // GET /api/jobs/types
router.get('/locations', getLocations);         // GET /api/jobs/locations
router.get('/company/:companyId', getCompanyJobs);
router.get('/:id', getJobById);

module.exports = router;