const CompanyService = require('../services/companyService');
const { validationResult } = require('express-validator');

exports.getAllCompanies = async (req, res) => {
    try {
        const companies = await CompanyService.getAllCompanies();
        res.json(companies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getCompanyById = async (req, res) => {
    try {
        const company = await CompanyService.getCompanyById(req.params.id);
        res.json(company);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.createCompany = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const company = await CompanyService.createCompany(req.body);
        res.status(201).json(company);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateCompany = async (req, res) => {
    try {
        const company = await CompanyService.updateCompany(req.params.id, req.body);
        res.json(company);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteCompany = async (req, res) => {
    try {
        await CompanyService.deleteCompany(req.params.id);
        res.json({ message: 'Company removed' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
