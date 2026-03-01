 const db = require('../config/db');

// Get student profile
exports.getStudentProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const [profiles] = await db.query(`
            SELECT u.full_name, u.email, u.phone,
                   s.skills, s.education, s.experience, s.resume_url
            FROM users u
            JOIN student_profiles s ON u.id = s.user_id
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
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

// Update student profile
exports.updateStudentProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { skills, education, experience, resume_url } = req.body;

        await db.query(
            `UPDATE student_profiles 
             SET skills = ?, education = ?, experience = ?, resume_url = ?
             WHERE user_id = ?`,
            [skills, education, experience, resume_url, userId]
        );

        res.json({
            success: true,
            message: 'Profile updated successfully'
        });

    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};