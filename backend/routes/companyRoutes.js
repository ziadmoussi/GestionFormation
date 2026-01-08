const express = require('express');
const { check } = require('express-validator');
const {
    getAllCompanies,
    getCompanyById,
    createCompany,
    updateCompany,
    deleteCompany
} = require('../controllers/companyController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', [protect, authorize('Admin', 'Assistant')], getAllCompanies);
router.get('/:id', [protect, authorize('Admin', 'Assistant')], getCompanyById);

router.post(
    '/',
    [protect, authorize('Admin', 'Assistant'), [
        check('name', 'Name is required').not().isEmpty()
    ]],
    createCompany
);

router.put('/:id', [protect, authorize('Admin', 'Assistant')], updateCompany);
router.delete('/:id', [protect, authorize('Admin')], deleteCompany);

module.exports = router;
