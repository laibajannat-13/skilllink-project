 const db = require('../config/db');

// Student: Apply for a job
exports.applyForJob = async (req, res) => {
    try {
        const studentId = req.user.id; // From auth middleware
        const { jobId, coverLetter } = req.body;

        // Check if already applied
        const [existing] = await db.query(
            'SELECT id FROM applications WHERE job_id = ? AND student_id = ?',
            [jobId, studentId]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'You have already applied for this job'
            });
        }

        // Get student profile id
        const [student] = await db.query(
            'SELECT id FROM student_profiles WHERE user_id = ?',
            [studentId]
        );

        if (student.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student profile not found'
            });
        }

        // Insert application
        const [result] = await db.query(
            'INSERT INTO applications (job_id, student_id, cover_letter) VALUES (?, ?, ?)',
            [jobId, student[0].id, coverLetter]
        );

        res.status(201).json({
            success: true,
            message: 'Application submitted successfully',
            applicationId: result.insertId
        });

    } catch (error) {
        console.error('Apply error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Student: Get my applications
exports.getMyApplications = async (req, res) => {
    try {
        const studentId = req.user.id;

        const [applications] = await db.query(`
            SELECT a.*, j.title, j.location, j.job_type, j.salary_range,
                   c.company_name, c.location as company_location
            FROM applications a
            JOIN jobs j ON a.job_id = j.id
            JOIN company_profiles c ON j.company_id = c.id
            WHERE a.student_id = (
                SELECT id FROM student_profiles WHERE user_id = ?
            )
            ORDER BY a.applied_date DESC
        `, [studentId]);

        res.json({
            success: true,
            applications
        });

    } catch (error) {
        console.error('Get my applications error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Company: Get applications for a job
exports.getJobApplications = async (req, res) => {
    try {
        const { jobId } = req.params;
        const companyId = req.user.id; // From auth middleware

        // Verify job belongs to this company
        const [job] = await db.query(
            `SELECT j.* FROM jobs j
             JOIN company_profiles c ON j.company_id = c.id
             WHERE j.id = ? AND c.user_id = ?`,
            [jobId, companyId]
        );

        if (job.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Job not found or not authorized'
            });
        }

        // Get applications
        const [applications] = await db.query(`
            SELECT a.*, u.full_name, u.email, u.phone,
                   s.skills, s.education, s.experience, s.resume_url
            FROM applications a
            JOIN student_profiles s ON a.student_id = s.id
            JOIN users u ON s.user_id = u.id
            WHERE a.job_id = ?
            ORDER BY a.applied_date DESC
        `, [jobId]);

        res.json({
            success: true,
            applications
        });

    } catch (error) {
        console.error('Get job applications error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Company: Update application status
exports.updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // pending, reviewed, accepted, rejected
        const companyId = req.user.id;

        // Verify application belongs to company's job
        const [application] = await db.query(
            `SELECT a.* FROM applications a
             JOIN jobs j ON a.job_id = j.id
             JOIN company_profiles c ON j.company_id = c.id
             WHERE a.id = ? AND c.user_id = ?`,
            [id, companyId]
        );

        if (application.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Application not found or not authorized'
            });
        }

        // Update status
        await db.query(
            'UPDATE applications SET status = ? WHERE id = ?',
            [status, id]
        );

        res.json({
            success: true,
            message: 'Application status updated successfully'
        });

    } catch (error) {
        console.error('Update status error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};