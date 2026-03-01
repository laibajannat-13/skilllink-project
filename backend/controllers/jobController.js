 const db = require('../config/db');

// Company: Post a new job
exports.postJob = async (req, res) => {
    try {
        const { company_id, title, description, requirements, location, job_type, salary_range, deadline } = req.body;

        const [result] = await db.query(
            `INSERT INTO jobs 
            (company_id, title, description, requirements, location, job_type, salary_range, deadline) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [company_id, title, description, requirements, location, job_type, salary_range, deadline]
        );

        res.status(201).json({
            success: true,
            message: 'Job posted successfully',
            jobId: result.insertId
        });
    } catch (error) {
        console.error('Post job error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get all jobs (for students)
exports.getAllJobs = async (req, res) => {
    try {
        const [jobs] = await db.query(`
            SELECT j.*, c.company_name, c.location as company_location 
            FROM jobs j
            JOIN company_profiles c ON j.company_id = c.id
            WHERE j.status = 'active'
            ORDER BY j.posted_date DESC
        `);

        res.json({
            success: true,
            jobs
        });
    } catch (error) {
        console.error('Get jobs error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get single job details
exports.getJobById = async (req, res) => {
    try {
        const { id } = req.params;

        const [jobs] = await db.query(`
            SELECT j.*, c.company_name, c.industry, c.website, c.description as company_description
            FROM jobs j
            JOIN company_profiles c ON j.company_id = c.id
            WHERE j.id = ?
        `, [id]);

        if (jobs.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        res.json({
            success: true,
            job: jobs[0]
        });
    } catch (error) {
        console.error('Get job error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Company: Get their posted jobs
exports.getCompanyJobs = async (req, res) => {
    try {
        const { companyId } = req.params;

        const [jobs] = await db.query(
            'SELECT * FROM jobs WHERE company_id = ? ORDER BY posted_date DESC',
            [companyId]
        );

        res.json({
            success: true,
            jobs
        });
    } catch (error) {
        console.error('Get company jobs error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Search jobs with filters
exports.searchJobs = async (req, res) => {
    try {
        const { 
            title, 
            location, 
            job_type, 
            min_salary, 
            max_salary,
            company 
        } = req.query;

        let query = `
            SELECT j.*, c.company_name, c.location as company_location 
            FROM jobs j
            JOIN company_profiles c ON j.company_id = c.id
            WHERE j.status = 'active'
        `;
        
        const params = [];

        // Add filters based on what's provided
        if (title) {
            query += ` AND j.title LIKE ?`;
            params.push('%${title}%');
        }

        if (location) {
            query += ` AND (j.location LIKE ? OR c.location LIKE ?)`;
            params.push('%${location}%', '%${location}%');
        }

        if (job_type) {
            query += ` AND j.job_type = ?`;
            params.push(job_type);
        }

        if (company) {
            query += ` AND c.company_name LIKE ?`;
            params.push('%${company}%');
        }

        // Salary range filters
        if (min_salary) {
            query += ` AND CAST(REPLACE(SUBSTRING_INDEX(j.salary_range, '-', 1), ',', '') AS UNSIGNED) >= ?`;
            params.push(min_salary);
        }

        if (max_salary) {
            query += ` AND CAST(REPLACE(SUBSTRING_INDEX(j.salary_range, '-', -1), ',', '') AS UNSIGNED) <= ?`;
            params.push(max_salary);
        }

        query += ` ORDER BY j.posted_date DESC`;

        const [jobs] = await db.query(query, params);

        res.json({
            success: true,
            count: jobs.length,
            jobs
        });

    } catch (error) {
        console.error('Search jobs error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get job types (for filter dropdown)
exports.getJobTypes = async (req, res) => {
    try {
        const [types] = await db.query(
            'SELECT DISTINCT job_type FROM jobs WHERE job_type IS NOT NULL'
        );

        res.json({
            success: true,
            jobTypes: types.map(t => t.job_type)
        });

    } catch (error) {
        console.error('Get job types error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get locations (for filter dropdown)
exports.getLocations = async (req, res) => {
    try {
        const [locations] = await db.query(
            'SELECT DISTINCT location FROM jobs WHERE location IS NOT NULL'
        );

        res.json({
            success: true,
            locations: locations.map(l => l.location)
        });

    } catch (error) {
        console.error('Get locations error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};