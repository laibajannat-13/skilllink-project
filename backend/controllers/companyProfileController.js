 const db = require('../config/db');

// Get company profile
exports.getCompanyProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const [profiles] = await db.query(`
            SELECT u.full_name, u.email, u.phone,
                   c.company_name, c.industry, c.website, 
                   c.description, c.location
            FROM users u
            JOIN company_profiles c ON u.id = c.user_id
            WHERE u.id = ?
        `, [userId]);

        if (profiles.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            });
        }

        res.json({
            success: true,
            profile: profiles[0]
        });

    } catch (error) {
        console.error('Get company profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update company profile
exports.updateCompanyProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { company_name, industry, website, description, location } = req.body;

        // Update users table (full_name)
        await db.query(
            'UPDATE users SET full_name = ? WHERE id = ?',
            [company_name, userId]
        );

        // Update company_profiles table
        await db.query(
            `UPDATE company_profiles 
             SET company_name = ?, industry = ?, website = ?, 
                 description = ?, location = ?
             WHERE user_id = ?`,
            [company_name, industry, website, description, location, userId]
        );

        res.json({
            success: true,
            message: 'Company profile updated successfully'
        });

    } catch (error) {
        console.error('Update company profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Get public company profile (for students)
exports.getPublicCompanyProfile = async (req, res) => {
    try {
        const { companyId } = req.params;

        const [profiles] = await db.query(`
            SELECT c.company_name, c.industry, c.website, 
                   c.description, c.location, u.email
            FROM company_profiles c
            JOIN users u ON c.user_id = u.id
            WHERE c.id = ?
        `, [companyId]);

        if (profiles.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Company not found'
            });
        }

        res.json({
            success: true,
            company: profiles[0]
        });

    } catch (error) {
        console.error('Get public company error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};