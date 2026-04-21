import { expect, test, type Page } from '@playwright/test';
import { env } from '../../src/config/env';
import { buildEmployee } from '../../src/utils/dataFactory';
import { LoginPage } from '../../src/ui/pages/loginPage';
import { BenefitsPage } from '../../src/ui/pages/benefitsPage';

async function loginToBenefits(page: Page) {
  const loginPage = new LoginPage(page);
  const benefitsPage = new BenefitsPage(page);

  await loginPage.goto(env.loginUrl);
  
  await loginPage.login(env.username, env.password);
  await benefitsPage.expectLoaded();
  await page.waitForTimeout(6000);

  return benefitsPage;
}

test.describe('Benefits UI essentials', () => {
  test('add employee flow from dashboard', async ({ page }) => {
    const benefitsPage = await loginToBenefits(page);
    page.setDefaultTimeout(6000);
    const employee = buildEmployee();

    await benefitsPage.addEmployee(employee);
    //await expect(benefitsPage.employeeRowByName(employee.firstName, employee.lastName)).toBeVisible();
    
  });

  test('negative: invalid login shows validation feedback', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(env.loginUrl);
    await loginPage.login('invalid-user', 'invalid-password');

    await expect(page.getByText(/invalid|incorrect|failed/i)).toBeVisible();
  });

  test('negative: dependants field rejects letters', async ({ page }) => {
    const benefitsPage = await loginToBenefits(page);
    const employee = buildEmployee();

    await benefitsPage.openAddEmployeeForm();
    await benefitsPage.fillEmployeeForm(employee.firstName, employee.lastName, 'abc');
    await benefitsPage.saveEmployee();

    expect(await benefitsPage.hasDependantsValidationFeedback()).toBeTruthy();
    await expect(benefitsPage.employeeRowByName(employee.firstName, employee.lastName)).not.toBeVisible();
  });

  test('negative: dependants field rejects negative number', async ({ page }) => {
    const benefitsPage = await loginToBenefits(page);
    const employee = buildEmployee();

    await benefitsPage.openAddEmployeeForm();
    await benefitsPage.fillEmployeeForm(employee.firstName, employee.lastName, '-1');
    await benefitsPage.saveEmployee();

    expect(await benefitsPage.hasDependantsValidationFeedback()).toBeTruthy();
    await expect(benefitsPage.employeeRowByName(employee.firstName, employee.lastName)).not.toBeVisible();
  });

  test('negative: dependants field is required (null/empty)', async ({ page }) => {
    const benefitsPage = await loginToBenefits(page);
    const employee = buildEmployee();

    await benefitsPage.openAddEmployeeForm();
    await benefitsPage.fillEmployeeForm(employee.firstName, employee.lastName, '');
    await benefitsPage.saveEmployee();

    expect(await benefitsPage.hasDependantsValidationFeedback()).toBeTruthy();
    await expect(benefitsPage.employeeRowByName(employee.firstName, employee.lastName)).not.toBeVisible();
  });
});