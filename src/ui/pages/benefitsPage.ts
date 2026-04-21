import { expect, type Locator, type Page } from '@playwright/test';
import type { EmployeePayload } from '../../types/employee';

export class BenefitsPage {
  readonly addEmployeeButton: Locator;

  constructor(private readonly page: Page) {
    this.addEmployeeButton = page.getByRole('button', { name: /add employee/i });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/Benefits/i);
    await expect(this.page.getByRole('table')).toBeVisible();
    this.page.setDefaultTimeout(3000);
    await expect(this.page.locator('#employeesTable')).toBeVisible();
    this.page.setDefaultTimeout(3000);
    await this.page.locator('#employeesTable tbody tr').count(); //wait for at least one row to be present in the table
    await expect(this.addEmployeeButton).toBeVisible();
    this.page.setDefaultTimeout(3000);
  }

  async openAddEmployeeForm(): Promise<void> {
    this.page.setDefaultTimeout(6000);
    await this.addEmployeeButton.click();
    this.page.setDefaultTimeout(6000);
    await expect(this.page.locator('#firstName')).toBeVisible();
    await expect(this.page.locator('#lastName')).toBeVisible();
    await expect(this.page.locator('#dependants')).toBeVisible();
    this.page.setDefaultTimeout(3000);   
  }

  async fillEmployeeForm(firstName: string, lastName: string, dependantsValue: string): Promise<void> {
    await this.page.getByLabel(/first name/i).fill(firstName);
    await this.page.getByLabel(/last name/i).fill(lastName);
    await this.page.getByLabel(/dependants|dependents/i).fill(dependantsValue);
  }

  async saveEmployee(): Promise<void> {
    await this.page.locator('#addEmployee').click();  
  }

  async addEmployee(employee: EmployeePayload): Promise<void> {
    await this.openAddEmployeeForm();
    this.page.setDefaultTimeout(6000);
    await this.fillEmployeeForm(employee.firstName, employee.lastName, String(employee.dependants));
    this.page.setDefaultTimeout(3000);
    await this.saveEmployee();
  }

  async hasDependantsValidationFeedback(): Promise<boolean> {
    const dependantsInput = this.page.getByLabel(/dependants|dependents/i);

    const browserValidationMessage = await dependantsInput.evaluate((el: Element) => {
      const input = el as HTMLInputElement;
      return input.validationMessage || '';
    });

    if (browserValidationMessage.trim().length > 0) {
      return true;
    }

    const ariaInvalid = await dependantsInput.getAttribute('aria-invalid');
    if (ariaInvalid === 'true') {
      return true;
    }

    const textFeedback = this.page.getByText(/required|invalid|number|numeric|must be/i);
    if ((await textFeedback.count()) > 0 && (await textFeedback.first().isVisible())) {
      return true;
    }

   const sysfeedback = this.page.getByLabel(/required|invalid|number|numeric|must be/i);
   if (await (sysfeedback).count() > 0 && await sysfeedback.first().isVisible() ) {
     return true;
   }  

    return false;
  }

  employeeRowByName(firstName: string, lastName: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(`${firstName}.*${lastName}`, 'i') });
  }
}