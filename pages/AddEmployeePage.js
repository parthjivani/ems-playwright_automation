const { BasePage } = require('./BasePage');

class AddEmployeePage extends BasePage {
  static PATH = '/employees/new';

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Add employee', level: 1 });
    this.employeeCode = page.getByLabel('Employee code');
    this.name = page.getByLabel('Name', { exact: true });
    this.email = page.getByLabel('Email');
    this.address = page.getByLabel('Address');
    this.submitButton = page.getByRole('button', { name: 'Add employee' });
  }

  /** @param {{ code: string, name: string, email: string, address: string }} employee */
  async addEmployee(employee) {
    await this.fill(this.employeeCode, employee.code);
    await this.fill(this.name, employee.name);
    await this.fill(this.email, employee.email);
    await this.fill(this.address, employee.address);
    await this.click(this.submitButton);
  }
}

module.exports = { AddEmployeePage };
