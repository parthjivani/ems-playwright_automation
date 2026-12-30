const { BasePage } = require('./BasePage');

class AddEmployeePage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Add employee', level: 1 });
    this.nameInput = page.getByLabel('Employee name');
    this.codeInput = page.getByLabel('Employee code');
    this.emailInput = page.getByLabel('Email');
    this.designationInput = page.getByLabel('Designation');
    this.addressInput = page.getByLabel('Address');
    this.submitButton = page.getByRole('button', { name: 'Add employee' });
  }

  async addEmployee({ name, code, email, designation, address }) {
    await this.nameInput.fill(name);
    await this.codeInput.fill(code);
    await this.emailInput.fill(email);
    await this.designationInput.fill(designation);
    await this.addressInput.fill(address);
    await this.submitButton.click();
  }
}

module.exports = { AddEmployeePage };
