import { expect, test } from '@playwright/test';
import { BenefitsApiClient } from '../../src/api/benefitsApiClient';
import { buildEmployee } from '../../src/utils/dataFactory';
import { calculateExpectedDeductionPerPaycheck } from '../../src/utils/benefitsCalculator';
//import { env } from '../../src/config/env';


let createdEmployeeId: string | undefined;

test.describe('Benefits API essentials', () => {
  test.afterEach(async ({ request }) => {  
    if (!createdEmployeeId) {
      return;
    }

    const client = new BenefitsApiClient(request);
    await client.deleteEmployee(createdEmployeeId);
    createdEmployeeId = undefined;
  });  //cleanup created employee after each test to maintain test isolation and avoid polluting test environment

  test('should create employee and match cost boundary expectation', async ({ request }) => {
    const client = new BenefitsApiClient(request);
    const employee = buildEmployee({ dependants: 1 });

    const createResponse = await client.createEmployee(employee);
    expect(createResponse.ok()).toBeTruthy();

    const created = await createResponse.json();
    createdEmployeeId = created.id;
    expect(created.firstName).toBe(employee.firstName);

    const expectedDeduction = calculateExpectedDeductionPerPaycheck(employee);
    expect(expectedDeduction).toBeCloseTo(57.69, 2);
  });

  test('negative: should reject invalid payload', async ({ request }) => {
    const client = new BenefitsApiClient(request);
    const invalidPayload = {   //Here we can test various invalid payload scenarios, 
    // for simplicity I'm using empty first and last name which should be rejected by backend validation
      firstName: '',
      lastName: '',
      dependants: 33
    };

    const response = await client.createEmployee(invalidPayload);
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

 test('salary should not be mutable through POST/PUT (bug detector)', async ({ request }) => {   
    const client = new BenefitsApiClient(request);
    const employee = buildEmployee({ dependants: 0, salary: 1000 });

    const createResponse = await client.createEmployee(employee);
    expect(createResponse.ok()).toBeTruthy();

    const created = await createResponse.json();
    createdEmployeeId = created.id;

    const initialSalary = Number(created.salary ?? 0);

    if (!createdEmployeeId) {
      throw new Error('createdEmployeeId is undefined');
    }
    const updateResponse = await client.updateEmployee(createdEmployeeId, {
      ...employee,
      firstName: `${employee.firstName}Updated`,
      salary: 999999,  //This simulates a bug where the salary field is mutable through the API, 
      // which should not be the case. The test will fail if the salary is updated after the POST/PUT request, 
      // indicating a potential issue in the API implementation. 
      // The test then retrieves the employee again to verify that the salary has not changed,
      // ensuring that the API correctly enforces immutability of the salary field.
    });

    //**** Debugging logs - can be uncommented for troubleshooting test failures***
    // console.log('Update response status:', updateResponse.status());
    // console.log('Update response body:', updateResponse.text());
    // console.log('Full URL:', `${env.apiBaseUrl}/api/employees/${createdEmployeeId}`);
    // console.log('Request URL:', updateResponse.url);
    // console.log('Response Status:', updateResponse.status());
    // console.log('Response Headers:', updateResponse.headers());

    expect(updateResponse.ok()).toBeFalsy();

    const getUpdatedResponse = await client.getEmployeeById(createdEmployeeId);
    expect(getUpdatedResponse.ok()).toBeTruthy();
    const updated = await getUpdatedResponse.json();

    expect(
      Number(updated.salary ?? initialSalary),
      `BUG: salary changed from ${initialSalary} to ${updated.salary} after POST/PUT`
    ).toBe(initialSalary);
  });

test('should delete employee successfully', async ({ request }) => {
    const client = new BenefitsApiClient(request);
    const employee = buildEmployee();

    const createResponse = await client.createEmployee(employee);
    expect(createResponse.ok()).toBeTruthy();

    const created = await createResponse.json();
    createdEmployeeId = created.id;

    if (!createdEmployeeId) {
      throw new Error('createdEmployeeId is undefined');
    }

    const deleteResponse = await client.deleteEmployee(createdEmployeeId);
    expect(deleteResponse.ok()).toBeTruthy();
    expect([200, 204]).toContain(deleteResponse.status());

    const getDeletedResponse = await client.getEmployeeById(createdEmployeeId);
    expect(getDeletedResponse.status()).toBe(404);

    const putAfterDeleteResponse = await client.updateEmployee(createdEmployeeId, {
      firstName: `${employee.firstName}AfterDelete`,
      lastName: `${employee.lastName}AfterDelete`,
      dependants: employee.dependants
    });
    expect(
      putAfterDeleteResponse.status(),
      `BUG: PUT after DELETE returned ${putAfterDeleteResponse.status()} (expected 404)`
    ).toBe(404);



    createdEmployeeId = undefined;
  });




  test('non-functional: list employees responds quickly', async ({ request }) => {
    const client = new BenefitsApiClient(request);
    const start = Date.now();
    const response = await client.getEmployees();
    const elapsedMs = Date.now() - start;

    expect(response.ok()).toBeTruthy();
    expect(elapsedMs).toBeLessThan(1500);
  });  //Performance test to ensure that the API responds within acceptable time limits, 
       // can help catch regressions in response times.


 

});