 const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus
} = require('../controllers/applicationController');

console.log('✅ applicationRoutes loaded!');

// All routes require authentication
router.use(auth);

// Student routes
router.post('/apply', applyForJob);                 // POST /api/applications/apply
router.get('/my-applications', getMyApplications);  // GET /api/applications/my-applications

// Company routes
router.get('/job/:jobId', getJobApplications);      // GET /api/applications/job/5
router.put('/:id/status', updateApplicationStatus); // PUT /api/applications/5/status

module.exports = router;