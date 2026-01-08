const Company = require('../models/companyModel');

class CompanyService {
    static async getAllCompanies() {
        return await Company.findAll();
    }

    static async getCompanyById(id) {
        const company = await Company.findById(id);
        if (!company) throw new Error('Company not found');
        return company;
    }

    static async createCompany(data) {
        const id = await Company.create(data);
        return { id, ...data };
    }

    static async updateCompany(id, data) {
        await this.getCompanyById(id);
        await Company.update(id, data);
        return { id, ...data };
    }

    static async deleteCompany(id) {
        await this.getCompanyById(id);
        await Company.delete(id);
    }
}

module.exports = CompanyService;
