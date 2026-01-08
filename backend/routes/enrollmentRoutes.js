const express = require('express');
const { check } = require('express-validator');
const {
    getAllEnrollments,
    createEnrollment,
    updateStatus
} = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', [protect, authorize('Admin', 'Assistant')], getAllEnrollments);

// Public route for enrollment
router.post(
    '/',
    [
        check('session_id', 'Session ID is required').not().isEmpty(),
        check('first_name', 'First Name is required').not().isEmpty(),
        check('email', 'Valid Email is required').isEmail()
    ],
    createEnrollment
);

router.patch('/:id/status', [protect, authorize('Admin', 'Assistant')], updateStatus);

module.exports = router;
